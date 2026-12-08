

        
            // Filter buttons
            const filters = document.querySelectorAll('.filter');
            const cards = document.querySelectorAll('.card');
            filters.forEach(btn => {
                btn.addEventListener('click', () => {
                    filters.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const f = btn.dataset.filter;
                    cards.forEach(c => {
                        if (f === 'all') c.style.display = 'flex';
                        else c.style.display = c.dataset.status === f ? 'flex' : 'none';
                    });
                });
            });

            // Toggle updates status for filtering
            document.querySelectorAll('.switch input').forEach(toggle => {
                toggle.addEventListener('change', () => {
                    const card = toggle.closest('.card');
                    card.dataset.status = toggle.checked ? 'active' : 'inactive';
                });
            });

            // Remove button
            document.querySelectorAll('.remove').forEach(btn => {
                btn.addEventListener('click', () => btn.closest('.card').remove());
            });

            // Light / Dark theme
            const themeBtn = document.getElementById('themeBtn');
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('light');
                themeBtn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
            });
    