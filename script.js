document.addEventListener('DOMContentLoaded', () => {
    const askBtn = document.getElementById('askBtn');
    const userQuery = document.getElementById('userQuery');
    const responseArea = document.getElementById('queryResponse');
    const responseContent = responseArea.querySelector('.content');
    const loader = responseArea.querySelector('.loader');

    // Counters logic
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target.toLocaleString() + (target === 24 ? "/7" : "+");
                }
            };
            updateCount();
        });
    };

    // Observer for counters
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            runCounters();
            observer.disconnect();
        }
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('.stats-banner'));

    // Handle Query
    askBtn.addEventListener('click', () => {
        const query = userQuery.value.trim();
        if (!query) return;

        // Show response area and loader
        responseArea.classList.remove('hidden');
        responseContent.innerHTML = '';
        loader.style.display = 'block';

        // Mock AI process
        setTimeout(() => {
            loader.style.display = 'none';
            const response = getMockResponse(query);
            responseContent.innerHTML = `
                <div class="response-message fade-in">
                    <h4 style="color: #10b981; margin-bottom: 10px;">LexiCore Intelligence:</h4>
                    <p>${response}</p>
                    <div style="margin-top: 20px; font-size: 0.8rem; color: #94a3b8;">
                        Sources: Pakistan Constitutional Archives & Global Knowledge Base
                    </div>
                </div>
            `;
        }, 1500);
    });

    const getMockResponse = (query) => {
        const q = query.toLowerCase();
        
        if (q.includes('constitution') || q.includes('article')) {
            return "Based on the 1973 Constitution of Pakistan, fundamental rights are protected under Articles 8-28. If you are inquiring about a specific article, please note that Article 25 ensures equality of citizens. For detailed legal proceedings, we recommend consulting a registered high court advocate.";
        }
        
        if (q.includes('legal advice') || q.includes('law')) {
            return "In Pakistan, legal matters are governed by the Civil Procedure Code and Pakistan Penal Code. For property disputes, the Transfer of Property Act 1882 is primary. We suggest verifying documents with the sub-registrar office.";
        }

        if (q.includes('who') || q.includes('what') || q.includes('how')) {
            return "That's an interesting general knowledge query! Based on our global knowledge index, your topic covers significant historical and scientific parameters. In Pakistan's context, such queries are often linked to the rich heritage and educational development since 1947.";
        }

        return "I've analyzed your query. While complex, LexiCore identifies this as a multi-disciplinary question. It seems to involve elements of Pakistani societal norms and general factual data. Would you like a deeper breakdown on specific legal aspects of this?";
    };

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(2, 6, 23, 0.95)';
            nav.style.padding = '0';
        } else {
            nav.style.background = 'rgba(2, 6, 23, 0.8)';
            nav.style.padding = '10px 0';
        }
    });
});
