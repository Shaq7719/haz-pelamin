// Logic Module: Luxury-Theme Compatible & AI Enhanced

// Constants
const ADMIN_EMAILS = ['ahmadhafi94@gmail.com', 'shaqiqulbalq@gmail.com'];
const ADMIN_PASSWORD = 'HafiShaq@2091';
const BRAND_NAME = "Haz Pelamin";

// Initial Mock Data - Luxury Theme
const INITIAL_ORDERS = [
    { id: 'ORD-8821', customer: 'Ali & Fatimah', date: '2026-03-15', status: 'Pending', step: 1, package: 'The Golden Era' },
    { id: 'ORD-8824', customer: 'John & Jane', date: '2026-04-20', status: 'In Progress', step: 3, package: 'Midnight Velvet' },
    { id: 'ORD-8830', customer: 'Siti & Rahim', date: '2026-05-10', status: 'Completed', step: 6, package: 'Royal Ivory Hall' }
];

// Workflow Steps
const WORKFLOW_STEPS = [
    { id: 1, label: 'Inquiry Received' },
    { id: 2, label: 'Retainer Secured' },
    { id: 3, label: 'Concept Visualization' },
    { id: 4, label: 'Artisan Production' },
    { id: 5, label: 'Venue Transformation' },
    { id: 6, label: 'Final Presentation' }
];


// State Management
const State = {
    getOrders: () => {
        const stored = localStorage.getItem('orders_luxury');
        return stored ? JSON.parse(stored) : INITIAL_ORDERS;
    },
    saveOrders: (orders) => {
        localStorage.setItem('orders_luxury', JSON.stringify(orders));
    },
    login: (email, password) => {
        if (ADMIN_EMAILS.includes(email) && password === ADMIN_PASSWORD) {
            sessionStorage.setItem('isAdmin', 'true');
            sessionStorage.setItem('userEmail', email);
            return true;
        }
        return false;
    },
    logout: () => {
        sessionStorage.removeItem('isAdmin');
        sessionStorage.removeItem('userEmail');
        window.location.href = 'index.html';
    },
    checkAuth: () => {
        return sessionStorage.getItem('isAdmin') === 'true';
    },
    updateOrderStep: (orderId, newStep) => {
        const orders = State.getOrders();
        const orderIndex = orders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
            orders[orderIndex].step = newStep;
            // Update status based on step
            if (newStep === 6) orders[orderIndex].status = 'Completed';
            else if (newStep > 1) orders[orderIndex].status = 'In Progress';
            else orders[orderIndex].status = 'Pending';

            State.saveOrders(orders);
            return true;
        }
        return false;
    }
};

// AI & Chatbot Logic (Admin Insights Only)
const AI = {
    // Admin AI Insights
    renderInsights: () => {
        const container = document.getElementById('ai-insights-container');
        if (!container) return;

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1A1A1A] text-white">
                <div class="p-6 border border-[#333]">
                    <h3 class="text-[#D4AF37] font-serif mb-4 flex items-center text-lg"><span class="mr-2">✨</span> AI Trend Prediction</h3>
                    <div class="space-y-4">
                        <div>
                            <div class="flex justify-between text-xs text-gray-400 mb-1"><span>Pastel Florals (Rising)</span> <span>88% Prob.</span></div>
                            <div class="h-1 bg-[#333] rounded-full overflow-hidden"><div class="h-full bg-green-500" style="width: 88%"></div></div>
                        </div>
                        <div>
                            <div class="flex justify-between text-xs text-gray-400 mb-1"><span>Neon Cyberpunk (Falling)</span> <span>12% Prob.</span></div>
                            <div class="h-1 bg-[#333] rounded-full overflow-hidden"><div class="h-full bg-red-500" style="width: 12%"></div></div>
                        </div>
                    </div>
                </div>
                <div class="p-6 border border-[#333]">
                    <h3 class="text-[#D4AF37] font-serif mb-4 flex items-center text-lg"><span class="mr-2">💬</span> Sentiment Analysis</h3>
                    <p class="text-gray-300 text-sm italic border-l-2 border-[#D4AF37] pl-4 mb-4">"Clients are statistically preferring 'Gold' and 'Classic' themes this season. Access to 'Rustic' inventory recommended."</p>
                    <div class="flex items-center space-x-2">
                        <span class="px-2 py-1 bg-green-900/30 text-green-400 text-xs border border-green-900 rounded">Positive Outlook</span>
                        <span class="px-2 py-1 bg-blue-900/30 text-blue-400 text-xs border border-blue-900 rounded">High Engagement</span>
                    </div>
                </div>
            </div>
        `;
    }
};

// UI Helpers - Luxury Styling
const UI = {
    renderOrders: (containerId) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        const orders = State.getOrders();
        container.innerHTML = orders.map(order => `
            <div class="luxury-card p-8 mb-6 border-l-4 ${UI.getStatusColor(order.status)} bg-[#1a1a1a] animated-fade-in group hover:border-[#D4AF37] transition-all relative overflow-hidden">
                <div class="flex justify-between items-start z-10 relative">
                    <div>
                        <span class="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-1 block">Ref: ${order.id}</span>
                        <h3 class="text-2xl font-serif text-white mb-1 group-hover:text-[#D4AF37] transition-colors">${order.customer}</h3>
                        <p class="text-gray-500 text-xs italic font-serif">Package: ${order.package}</p>
                    </div>
                    <span class="px-4 py-1 border border-gray-700 text-[10px] uppercase tracking-widest ${UI.getStatusBadge(order.status)}">
                        ${order.status}
                    </span>
                </div>
                
                <div class="mt-8 border-t border-[#333] pt-6">
                    <div class="flex justify-between items-center mb-4">
                        <label class="text-[10px] uppercase tracking-widest text-gray-500">Milestone</label>
                        <span class="text-sm font-serif text-[#D4AF37] italic">${WORKFLOW_STEPS[order.step - 1].label}</span>
                    </div>
                    
                    <div class="relative pt-1">
                        <div class="overflow-hidden h-1 mb-4 text-xs flex rounded bg-[#333]">
                            <div style="width:${(order.step / 6) * 100}%" class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#D4AF37] transition-all duration-1000 ease-out"></div>
                        </div>
                        <input type="range" min="1" max="6" value="${order.step}" 
                            class="w-full h-2 bg-transparent absolute top-0 opacity-0 cursor-pointer"
                            title="Slide to update progress"
                            oninput="Logic.handleStepChange('${order.id}', this.value)">
                    </div>
                    
                    <div class="flex justify-between text-[10px] text-gray-600 font-mono">
                        <span>INITIATION</span>
                        <span>COMPLETION</span>
                    </div>
                </div>
            </div>
        `).join('');
    },
    getStatusColor: (status) => {
        if (status === 'Completed') return 'border-green-800';
        if (status === 'In Progress') return 'border-[#D4AF37]';
        return 'border-gray-600';
    },
    getStatusBadge: (status) => {
        if (status === 'Completed') return 'text-green-500 border-green-900';
        if (status === 'In Progress') return 'text-[#D4AF37] border-[#D4AF37]';
        return 'text-gray-400 border-gray-600';
    }
};

// Global Logic Exposure
window.Logic = {
    handleStepChange: (orderId, val) => {
        State.updateOrderStep(orderId, parseInt(val));
        // Re-render to show updates
        UI.renderOrders('orders-container');
    }
};
