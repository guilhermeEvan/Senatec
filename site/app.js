// Dados dos equipamentos
const equipamentos = [
    {
        id: 1,
        nome: "Enceradeira Profissional",
        descricao: "Alta performance para brilho e proteção de pisos",
        imagem: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
        precoVenda: 2490,
        precoLocacao: 89,
        categoria: "enceradeiras",
        especificacoes: "Potência: 1500W, Rotação: 1500rpm"
    },
    {
        id: 2,
        nome: "Lavadora de Piso Industrial",
        descricao: "Limpeza profunda para grandes áreas",
        imagem: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400",
        precoVenda: 5890,
        precoLocacao: 199,
        categoria: "lavadoras",
        especificacoes: "Capacidade: 70L, Autonomia: 3h"
    },
    {
        id: 3,
        nome: "Lavadora de Escadas Rolantes",
        descricao: "Especial para manutenção de escadas rolantes",
        imagem: "https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=400",
        precoVenda: 12900,
        precoLocacao: 390,
        categoria: "lavadoras",
        especificacoes: "Sistema automático"
    },
    {
        id: 4,
        nome: "Polidora de Piso",
        descricao: "Acabamento perfeito para pisos de mármore e granito",
        imagem: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
        precoVenda: 3490,
        precoLocacao: 129,
        categoria: "polidoras",
        especificacoes: "Velocidade variável"
    },
    {
        id: 5,
        nome: "Jateadora de Areia",
        descricao: "Remoção de tinta e limpeza pesada",
        imagem: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400",
        precoVenda: 8900,
        precoLocacao: 299,
        categoria: "jateadoras",
        especificacoes: "Pressão máxima: 150PSI"
    },
    {
        id: 6,
        nome: "Enceradeira de Alta Rotação",
        descricao: "Para pisos de madeira e vinílico",
        imagem: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
        precoVenda: 3200,
        precoLocacao: 110,
        categoria: "enceradeiras",
        especificacoes: "Rotação: 2000rpm"
    }
];

// Depoimentos
const depoimentos = [
    {
        nome: "Maria Silva",
        cargo: "Gerente de Operações",
        texto: "Equipamentos de excelente qualidade e atendimento impecável. A locação das lavadoras de piso otimizou muito nossa limpeza.",
        estrelas: 5
    },
    {
        nome: "João Santos",
        cargo: "Facility Manager",
        texto: "A LimpMaster é nossa parceira há 5 anos. Sempre com equipamentos modernos e suporte técnico excepcional.",
        estrelas: 5
    },
    {
        nome: "Ana Oliveira",
        cargo: "Coordenadora de Limpeza",
        texto: "Melhor custo-benefício do mercado. As enceradeiras são potentes e duráveis. Recomendo!",
        estrelas: 5
    }
];

// Função para renderizar equipamentos
function renderizarEquipamentos(categoria = 'todos') {
    const grid = document.getElementById('equipamentosGrid');
    const equipamentosFiltrados = categoria === 'todos' 
        ? equipamentos 
        : equipamentos.filter(e => e.categoria === categoria);
    
    grid.innerHTML = equipamentosFiltrados.map(equip => `
        <div class="equipamento-card">
            <img src="${equip.imagem}" alt="${equip.nome}" class="equipamento-image">
            <div class="equipamento-info">
                <h3 class="equipamento-nome">${equip.nome}</h3>
                <p class="equipamento-descricao">${equip.descricao}</p>
                <div class="precos">
                    <div class="preco-venda">
                        <div class="preco-label">Venda</div>
                        <div class="preco-valor">R$ ${equip.precoVenda.toLocaleString()}</div>
                    </div>
                    <div class="preco-locacao">
                        <div class="preco-label">Locação/dia</div>
                        <div class="preco-valor">R$ ${equip.precoLocacao}</div>
                    </div>
                </div>
                <div class="equipamento-buttons">
                    <button class="btn-comprar" onclick="comprarEquipamento(${equip.id})">Comprar</button>
                    <button class="btn-alugar" onclick="alugarEquipamento(${equip.id})">Alugar</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Função para renderizar depoimentos
function renderizarDepoimentos() {
    const grid = document.getElementById('depoimentosGrid');
    
    grid.innerHTML = depoimentos.map(dep => `
        <div class="depoimento-card">
            <div class="stars">${'★'.repeat(dep.estrelas)}${'☆'.repeat(5-dep.estrelas)}</div>
            <p class="depoimento-texto">"${dep.texto}"</p>
            <div class="depoimento-autor">${dep.nome}</div>
            <div class="depoimento-cargo">${dep.cargo}</div>
        </div>
    `).join('');
}

// Função para filtrar equipamentos
function filterEquipamentos(categoria) {
    renderizarEquipamentos(categoria);
    
    // Atualizar botões ativos
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Funções de ação
function comprarEquipamento(id) {
    const equip = equipamentos.find(e => e.id === id);
    alert(`Você escolheu comprar: ${equip.nome}\nValor: R$ ${equip.precoVenda.toLocaleString()}\n\nEntraremos em contato em breve!`);
    openModal();
}

function alugarEquipamento(id) {
    const equip = equipamentos.find(e => e.id === id);
    alert(`Você escolheu alugar: ${equip.nome}\nValor diário: R$ ${equip.precoLocacao}\n\nEntraremos em contato para detalhes!`);
    openModal();
}

// Menu Mobile
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu.style.display === 'flex') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'flex';
    }
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').style.display = 'none';
}

// Modal
function openModal() {
    document.getElementById('contactModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('contactModal').style.display = 'none';
}

// Funções de contato
function openWhatsApp() {
    window.location.href = 'https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20um%20orçamento';
}

function openContact() {
    openModal();
}

// Scroll para equipamentos
function scrollToEquipamentos() {
    document.getElementById('equipamentos').scrollIntoView({ behavior: 'smooth' });
}

// Formulário de contato
document.addEventListener('DOMContentLoaded', function() {
    renderizarEquipamentos();
    renderizarDepoimentos();
    
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            closeModal();
            form.reset();
        });
    }
    
    // Fechar modal clicando fora
    window.onclick = function(event) {
        const modal = document.getElementById('contactModal');
        if (event.target === modal) {
            closeModal();
        }
    }
});

// Smooth scroll para links âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});