<script>
  let name = $state('');
  let email = $state('');
  let password = $state('');
  let role = $state('CommercialClient');
  let companyName = $state('');
  let message = $state('');
  let isError = $state(false);

  async function handleRegister(e) {
    e.preventDefault();
    message = '';
    isError = false;

    try {
      const res = await fetch('http://localhost:4001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role, companyName })
      });

      const data = await res.json();

      if (!res.ok) {
        isError = true;
        message = data.message || 'Registration failed';
      } else {
        message = 'Account created successfully! Redirecting to login...';
        setTimeout(() => {
          window.location.href = '/login';
        }, 1200);
      }
    } catch (err) {
      isError = true;
      message = 'Unable to connect to Auth service on port 4001.';
    }
  }
</script>

<div style="max-width: 450px; margin: 4rem auto; font-family: system-ui, sans-serif; padding: 2rem; border: 1px solid #e2e8f0; border-radius: 12px; background: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
  <h2 style="font-size: 1.75rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Create Account</h2>
  <p style="color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem;">Join the Bladwin Commercial Real Estate Platform</p>

  {#if message}
    <div style="padding: 0.75rem; border-radius: 6px; margin-bottom: 1rem; font-size: 0.875rem; {isError ? 'background: #fef2f2; color: #dc2626; border: 1px solid #fecaca;' : 'background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0;'}">
      {message}
    </div>
  {/if}

  <form onsubmit={handleRegister} style="display: flex; flex-direction: column; gap: 1rem;">
    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Full Name</label>
      <input type="text" bind:value={name} required style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Email Address</label>
      <input type="email" bind:value={email} required style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Password</label>
      <input type="password" bind:value={password} required style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Role</label>
      <select bind:value={role} style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;">
        <option value="CommercialClient">Commercial Client / Investor</option>
        <option value="Broker">Commercial Real Estate Broker</option>
      </select>
    </div>

    <div>
      <label style="display: block; font-size: 0.875rem; font-weight: 600; color: #334155; margin-bottom: 0.25rem;">Company / Firm Name (Optional)</label>
      <input type="text" bind:value={companyName} style="width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box;" />
    </div>

    <button type="submit" style="margin-top: 0.5rem; padding: 0.75rem; background: #2563eb; color: white; border: none; border-radius: 6px; font-weight: 700; cursor: pointer;">
      Sign Up
    </button>
  </form>

  <p style="text-align: center; font-size: 0.875rem; color: #64748b; margin-top: 1.5rem;">
    Already have an account? <a href="/login" style="color: #2563eb; text-decoration: none; font-weight: 600;">Log In</a>
  </p>
</div>