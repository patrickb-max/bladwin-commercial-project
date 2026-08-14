<script>
  let email = $state('');
  let password = $state('');
  let message = $state('');
  let isError = $state(false);

  async function handleLogin(e) {
    e.preventDefault();
    message = '';
    isError = false;

    try {
      const res = await fetch('http://localhost:4001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        isError = true;
        message = data.message || 'Login failed';
      } else {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        message = `Welcome back, ${data.user.name}!`;
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      }
    } catch (err) {
      isError = true;
      message = 'Unable to connect to Auth service on port 4001.';
    }
  }
</script>

<div style="max-width: 400px; margin: 4rem auto; font-family: system-ui, sans-serif; padding: 2rem; border: 1px solid #e2e8f0; border-radius: 12px; background: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
  
  <!-- Back Button / Link -->
  <a href="/" style="display: inline-flex; align-items: center; gap: 0.5rem; color: #64748b; text-decoration: none; font-size: 0.875rem; font-weight: 600; margin-bottom: 1.5rem; transition: color 0.2s;" onmouseover={(e) => e.currentTarget.style.color = '#0f172a'} onmouseleave={(e) => e.currentTarget.style.color = '#64748b'}>
    &larr; Back to Listings
  </a>

  <h2 style="font-size: 1.75rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem; margin-top: 0;">Log In</h2>
  <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Access your commercial real estate account</p>

  {#if message}
    <div style="padding: 0.75rem; border-radius: 6px; margin-bottom: 1rem; font-size: 0.875rem; {isError ? 'background: #fef2f2; color: #dc2626; border: 1px solid #fecaca;' : 'background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0;'}">
      {message}
    </div>
  {/if}

  <form onsubmit={handleLogin} style="display: flex; flex-direction: column; gap: 1rem;">
    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Email Address</label>
      <input type="email" bind:value={email} required style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Password</label>
      <input type="password" bind:value={password} required style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <button type="submit" style="margin-top: 0.5rem; padding: 0.75rem; background: #0f172a; color: white; border: none; border-radius: 6px; font-weight: 700; cursor: pointer;">
      Log In
    </button>
  </form>

  <p style="text-align: center; font-size: 0.875rem; color: #64748b; margin-top: 1.5rem;">
    Don't have an account? <a href="/register" style="color: #2563eb; text-decoration: none; font-weight: 600;">Register here</a>
  </p>
</div>