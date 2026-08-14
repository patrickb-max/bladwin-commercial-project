<script>
  let { data } = $props();

  let selectedProperty = $state(null);
  let clientName = $state('');
  let clientEmail = $state('');
  let phone = $state('');
  let message = $state('');
  let statusMessage = $state('');
  let isError = $state(false);

  function openInquiryModal(property) {
    selectedProperty = property;
    statusMessage = '';
    isError = false;
  }

  function closeModal() {
    selectedProperty = null;
    clientName = '';
    clientEmail = '';
    phone = '';
    message = '';
  }

  async function handleInquirySubmit(e) {
    e.preventDefault();
    statusMessage = '';
    isError = false;

    try {
      const res = await fetch('http://localhost:4003/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: selectedProperty._id,
          propertyTitle: selectedProperty.title,
          clientName,
          clientEmail,
          phone,
          message
        })
      });

      const result = await res.json();

      if (!res.ok) {
        isError = true;
        statusMessage = result.error || 'Failed to send inquiry.';
      } else {
        statusMessage = 'Inquiry sent successfully! A broker will contact you shortly.';
        setTimeout(() => closeModal(), 2000);
      }
    } catch (err) {
      isError = true;
      statusMessage = 'Could not connect to Inquiry service on port 4003.';
    }
  }
</script>

<div class="min-h-screen bg-slate-100 text-slate-800 pb-20">
  
  <!-- Navigation Header -->
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
    <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-sky-500/20">
          B
        </div>
        <div>
          <span class="text-xl font-black tracking-tight text-slate-900 block">BLADWIN</span>
          <span class="text-[10px] font-bold text-sky-600 uppercase tracking-widest block -mt-1">Commercial Real Estate</span>
        </div>
      </div>

      <nav class="flex items-center gap-3">
        <a href="/login" class="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all">Log In</a>
        <a href="/register" class="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-md shadow-sky-500/20 transition-all">Get Started</a>
      </nav>
    </div>
  </header>

  <!-- Hero Banner -->
  <section class="max-w-7xl mx-auto px-6 pt-12 pb-10 text-center">
    <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 text-sky-800 border border-sky-200 text-xs font-bold uppercase tracking-wider mb-4">
      <span class="w-2 h-2 rounded-full bg-sky-500"></span> Commercial Real Estate
    </span>
    <h1 class="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
      Available Commercial Properties
    </h1>
    <p class="text-slate-500 text-sm sm:text-base max-w-xl mx-auto mt-3">
      Browse high-value office spaces, retail hubs, and warehouses.
    </p>
  </section>

  <!-- Main Grid -->
  <main class="max-w-7xl mx-auto px-6">
    {#if !data || !data.properties || data.properties.length === 0}
      <!-- Empty State -->
      <div class="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-slate-300 max-w-md mx-auto shadow-xs">
        <h3 class="text-lg font-bold text-slate-700">No Commercial Listings Found</h3>
        <p class="text-xs text-slate-400 mt-2">Ensure MongoDB is running and run <code class="bg-slate-100 text-slate-600 px-2 py-1 rounded font-mono">npm run seed</code>.</p>
      </div>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each data.properties as item}
          <div class="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
            
            <!-- Property Image -->
            <div class="relative h-52 bg-slate-100 overflow-hidden">
              <img 
                src={item.image || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"} 
                alt={item.title} 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
              
              <div class="absolute top-4 left-4 flex gap-2">
                <span class="bg-white/90 backdrop-blur-md text-sky-700 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  {item.propertyType}
                </span>
                <span class="bg-emerald-600 text-white font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  For {item.listingType}
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1 mb-1">{item.title}</h3>
                <p class="text-xs text-slate-500 mb-4 flex items-center gap-1">
                  📍 {item.location?.address}, {item.location?.city}
                </p>

                <div class="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-6 flex justify-between items-center text-xs">
                  <span class="text-slate-500">Total Area</span>
                  <span class="text-slate-800 font-bold">{item.areaSqFt ? item.areaSqFt.toLocaleString() : 'N/A'} <span class="text-slate-400 font-normal">sq ft</span></span>
                </div>
              </div>

              <div class="flex justify-between items-center border-t border-slate-100 pt-4 mt-auto">
                <div>
                  <span class="text-[10px] uppercase font-extrabold text-slate-400 block">Asking Price</span>
                  <span class="text-2xl font-black text-slate-900">
                    ${item.price ? item.price.toLocaleString() : 'N/A'}
                    {#if item.listingType === 'Lease'}<span class="text-xs font-normal text-slate-500">/mo</span>{/if}
                  </span>
                </div>

                <button 
                  onclick={() => openInquiryModal(item)}
                  class="bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95">
                  Inquire
                </button>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </main>

  <!-- Bright Modal -->
  {#if selectedProperty}
    <div class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
        <div class="flex justify-between items-center mb-2">
          <h3 class="text-xl font-extrabold text-slate-900">Property Inquiry</h3>
          <button onclick={closeModal} class="w-8 h-8 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 font-bold flex items-center justify-center transition-colors">&times;</button>
        </div>

        <p class="text-xs text-slate-500 mb-6">
          Submitting request for <strong class="text-slate-800">{selectedProperty.title}</strong>
        </p>

        {#if statusMessage}
          <div class="p-3.5 rounded-xl text-xs font-bold mb-4 {isError ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}">
            {statusMessage}
          </div>
        {/if}

        <form onsubmit={handleInquirySubmit} class="flex flex-col gap-4">
          <div>
            <label for="inquiry-name" class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Your Name</label>
            <input id="inquiry-name" type="text" bind:value={clientName} required class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-all" placeholder="John Doe" />
          </div>

          <div>
            <label for="inquiry-email" class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
            <input id="inquiry-email" type="email" bind:value={clientEmail} required class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-all" placeholder="john@company.com" />
          </div>

          <div>
            <label for="inquiry-phone" class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number</label>
            <input id="inquiry-phone" type="tel" bind:value={phone} class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-all" placeholder="+1 (555) 000-0000" />
          </div>

          <div>
            <label for="inquiry-msg" class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Requirements / Message</label>
            <textarea id="inquiry-msg" bind:value={message} required rows="3" placeholder="We are interested in leasing..." class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-all"></textarea>
          </div>

          <div class="flex justify-end gap-3 mt-2">
            <button type="button" onclick={closeModal} class="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-500/20 transition-all">Submit Request</button>
          </div>
        </form>
      </div>
    </div>
  {/if}
</div>