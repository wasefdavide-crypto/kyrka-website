import { PGlite } from "./pg-validation/node_modules/@electric-sql/pglite/dist/index.js";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const db = new PGlite();
const a = "00000000-0000-4000-8000-000000000001";
const b = "00000000-0000-4000-8000-000000000002";
const c = "00000000-0000-4000-8000-000000000003";
await db.exec(`
  create role anon;
  create role authenticated;
  create schema auth;
  create table auth.users(id uuid primary key);
  create function auth.uid() returns uuid language sql stable
    as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to authenticated;
  insert into auth.users values ('${a}'), ('${b}'), ('${c}');
  create table public.member_profiles(user_id uuid primary key, display_name text);
  insert into public.member_profiles values ('${a}', 'Anna'), ('${b}', 'Bertil'), ('${c}', 'Cecilia');
`);
const migration = await readFile("/root/supabase-game-friends.sql", "utf8");
await db.exec(migration);
await db.exec(migration);
async function login(id) {
  await db.exec(`reset role; set role authenticated; select set_config('request.jwt.claim.sub', '${id}', false)`);
}
async function snapshot() {
  return (await db.query("select public.game_friends_snapshot() as value")).rows[0].value;
}
async function call(sql, args = []) {
  return db.query(sql, args);
}
await login(a);
const first = await snapshot();
assert.match(first.code, /^[0-9A-F]{12}$/);
assert.equal((await snapshot()).code, first.code);
await assert.rejects(call("select * from public.game_player_codes"), /permission denied/);
await assert.rejects(call("select public.game_send_friend_request($1)", [first.code]), /dig själv/);
await login(b);
const second = await snapshot();
assert.notEqual(first.code, second.code);
await login(c);
await snapshot();
await login(a);
await assert.rejects(call("select public.game_send_friend_request($1)", ["invalid"]), /giltig/);
await call("select public.game_send_friend_request($1)", [second.code]);
const outgoing = await snapshot();
assert.equal(outgoing.outgoing.length, 1);
assert.equal(outgoing.outgoing[0].name, "Bertil");
const id = outgoing.outgoing[0].id;
await assert.rejects(call("select public.game_send_friend_request($1)", [second.code]), /redan vänner/);
await assert.rejects(call("select public.game_respond_friend_request($1, true)", [id]), /finns inte längre/);
await login(c);
await assert.rejects(call("select public.game_remove_friendship($1)", [id]), /finns inte längre/);
await login(b);
const incoming = await snapshot();
assert.equal(incoming.incoming[0].name, "Anna");
await assert.rejects(call("select public.game_send_friend_request($1)", [first.code]), /redan vänner/);
await call("select public.game_respond_friend_request($1, false)", [id]);
assert.equal((await snapshot()).incoming.length, 0);
await login(a);
await call("select public.game_send_friend_request($1)", [second.code]);
const secondId = (await snapshot()).outgoing[0].id;
await login(b);
await call("select public.game_respond_friend_request($1, true)", [secondId]);
assert.equal((await snapshot()).friends[0].name, "Anna");
await login(a);
assert.equal((await snapshot()).friends[0].name, "Bertil");
await call("select public.game_remove_friendship($1)", [secondId]);
assert.equal((await snapshot()).friends.length, 0);
await login(b);
assert.equal((await snapshot()).friends.length, 0);
await db.exec("reset role; set role anon");
await assert.rejects(call("select public.game_friends_snapshot()"), /permission denied/);
await db.close();
console.log("Game friend migration: code generation, permissions, requests, acceptance, rejection and removal passed.");
