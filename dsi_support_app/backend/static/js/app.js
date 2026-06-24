const API_BASE_URL = '/api';

let currentNE = '';
let selectedTicket = null;

// DOM Elements
const viewDashboard = document.getElementById('view-dashboard');
const viewPreregister = document.getElementById('view-preregister');
const headerTitle = document.getElementById('header-title');

function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-brand-accent/10', 'text-brand-highlight');
        btn.classList.add('text-slate-400');
    });
    const activeBtn = document.getElementById(`nav-${tab}`);
    activeBtn.classList.add('active', 'bg-brand-accent/10', 'text-brand-highlight');
    activeBtn.classList.remove('text-slate-400');

    if (tab === 'dashboard') {
        viewDashboard.classList.remove('hidden');
        viewPreregister.classList.add('hidden');
        headerTitle.innerText = 'Panel de Control DSI';
        fetchTickets();
    } else {
        viewDashboard.classList.add('hidden');
        viewPreregister.classList.remove('hidden');
        headerTitle.innerText = 'Módulo de Prerregistro';
        resetPreregister();
    }
}

async function fetchTickets() {
    try {
        const res = await fetch(`${API_BASE_URL}/tickets`);
        if (res.ok) {
            const tickets = await res.json();
            renderTickets(tickets);
        }
    } catch (e) {
        console.error("Error fetching tickets:", e);
    }
}

function renderTickets(tickets) {
    const statuses = ['PENDIENTE', 'EN PROCESO', 'TERMINADO'];
    
    statuses.forEach(status => {
        const container = document.getElementById(`tickets-${status.toLowerCase().replace(' ', '-')}`);
        const filtered = tickets.filter(t => t.estado === status);
        
        if (filtered.length === 0) {
            container.innerHTML = `<div class="text-sm text-slate-500 italic mt-2">No hay tickets ${status.toLowerCase()}.</div>`;
            return;
        }

        container.innerHTML = filtered.map(t => `
            <div onclick='openModal(${JSON.stringify(t).replace(/'/g, "&#39;")})' class="bg-slate-800 p-3 rounded-lg cursor-pointer hover:bg-slate-700 transition border border-slate-700">
                <div class="flex justify-between">
                    <span class="font-semibold text-white text-sm">${t.nombre_completo || 'Desconocido'}</span>
                    <span class="text-xs text-slate-400">#${t.id_ticket}</span>
                </div>
                <div class="text-xs text-brand-accent mt-1">${t.solicitud_categoria || 'Sin categoría'}</div>
                <div class="text-xs text-slate-500 mt-1">${new Date(t.fecha_registro).toLocaleTimeString()}</div>
            </div>
        `).join('');
    });
}

// Preregister Flow
function resetPreregister() {
    document.getElementById('prereg-step-1').classList.remove('hidden');
    document.getElementById('prereg-step-2').classList.add('hidden');
    document.getElementById('prereg-step-3').classList.add('hidden');
    document.getElementById('input-ne').value = '';
    currentNE = '';
}

async function searchNE() {
    const neInput = document.getElementById('input-ne').value;
    if (!neInput) return;
    currentNE = neInput;

    try {
        const res = await fetch(`${API_BASE_URL}/users/${currentNE}`);
        const data = await res.json();
        
        const welcomeDiv = document.getElementById('user-welcome');
        if (data && data.nombre_completo) {
            welcomeDiv.classList.remove('hidden');
            welcomeDiv.innerText = `¡Bienvenido de nuevo, ${data.nombre_completo}!`;
            document.getElementById('input-nombre').value = data.nombre_completo || '';
            document.getElementById('input-telefono').value = data.telefono_celular || '';
            document.getElementById('input-area').value = data.area_puesto || '';
            document.getElementById('input-delegacion').value = data.delegacion_distrito || '';
        } else {
            welcomeDiv.classList.add('hidden');
            document.getElementById('input-nombre').value = '';
            document.getElementById('input-telefono').value = '';
            document.getElementById('input-area').value = '';
            document.getElementById('input-delegacion').value = '';
        }
        
        document.getElementById('input-motivo').value = '';
        document.getElementById('prereg-step-1').classList.add('hidden');
        document.getElementById('prereg-step-2').classList.remove('hidden');
    } catch (e) {
        console.error(e);
    }
}

async function submitPreregister() {
    const payload = {
        id_empleado: currentNE,
        nombre_completo: document.getElementById('input-nombre').value,
        telefono_celular: document.getElementById('input-telefono').value,
        area_puesto: document.getElementById('input-area').value,
        delegacion_distrito: document.getElementById('input-delegacion').value,
        solicitud_categoria: document.getElementById('input-motivo').value
    };

    try {
        const res = await fetch(`${API_BASE_URL}/tickets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (res.ok) {
            document.getElementById('prereg-step-2').classList.add('hidden');
            document.getElementById('prereg-step-3').classList.remove('hidden');
            document.getElementById('success-msg').innerText = '¡Registro exitoso! Tu ticket está en Pendientes.';
            
            setTimeout(() => {
                resetPreregister();
            }, 3000);
        }
    } catch (e) {
        console.error(e);
    }
}

// Modal flow
function openModal(ticket) {
    selectedTicket = ticket;
    const modal = document.getElementById('ticket-modal');
    modal.classList.remove('hidden');
    
    document.getElementById('modal-title').innerText = `Ticket #${ticket.id_ticket}`;
    document.getElementById('modal-user').innerText = ticket.nombre_completo || 'Desconocido';
    document.getElementById('modal-motivo').innerText = ticket.solicitud_categoria || 'Sin categoría';
    document.getElementById('modal-estado').innerText = ticket.estado;

    document.getElementById('modal-action-pendiente').classList.add('hidden');
    document.getElementById('modal-action-enproceso').classList.add('hidden');
    document.getElementById('modal-action-terminado').classList.add('hidden');

    if (ticket.estado === 'PENDIENTE') {
        document.getElementById('modal-action-pendiente').classList.remove('hidden');
    } else if (ticket.estado === 'EN PROCESO') {
        document.getElementById('modal-action-enproceso').classList.remove('hidden');
        document.getElementById('modal-notas').value = '';
        document.getElementById('modal-atendido').value = '';
    } else if (ticket.estado === 'TERMINADO') {
        document.getElementById('modal-action-terminado').classList.remove('hidden');
    }
}

function closeModal() {
    document.getElementById('ticket-modal').classList.add('hidden');
    selectedTicket = null;
}

async function updateTicketStatus(newStatus) {
    if (!selectedTicket) return;
    
    const payload = { estado: newStatus };
    if (newStatus === 'TERMINADO') {
        payload.notas_dsi = document.getElementById('modal-notas').value;
        payload.atendido_por = document.getElementById('modal-atendido').value;
    }

    try {
        const res = await fetch(`${API_BASE_URL}/tickets/${selectedTicket.id_ticket}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (res.ok) {
            closeModal();
            fetchTickets();
        }
    } catch (e) {
        console.error(e);
    }
}

function copyTemplate() {
    if (!selectedTicket) return;
    const template = `[SOPORTE DSI REGIONAL]
Colaborador: ${selectedTicket.nombre_completo} (NE: ${selectedTicket.id_empleado})
Área: ${selectedTicket.area_puesto || 'N/A'} | Distrito: ${selectedTicket.delegacion_distrito || 'N/A'}
---
DETALLE DE SOPORTE: ${selectedTicket.solicitud_categoria}
${selectedTicket.notas_dsi || 'Atención completada exitosamente.'}
---
Estatus: Terminado
Atendido por: ${selectedTicket.atendido_por || 'Soporte DSI'}`;
    
    navigator.clipboard.writeText(template);
    alert('Plantilla copiada al portapapeles');
}

// Initial fetch
fetchTickets();
