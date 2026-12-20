(() => {
  let snapshot = { data: null, isPending: true, error: null };
  const listeners = new Set();

  function publish(next) {
    snapshot = next;
    listeners.forEach(listener => listener());
  }

  window.CHURCH_GAME_AUTH = {
    getSnapshot: () => snapshot,
    friends: null,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setUser(user) {
      publish({
        data: user ? {
          user: {
            id: user.id,
            name: user.user_metadata?.display_name || user.email?.split("@")[0] || "Medlem",
            email: user.email || null,
            image: null
          }
        } : null,
        isPending: false,
        error: null
      });
    },
    setError(message) {
      publish({ data: null, isPending: false, error: message });
    }
  };
})();
