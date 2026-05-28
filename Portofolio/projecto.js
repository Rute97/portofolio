// Dados dos projetos com suas respectivas imagens
const projetos = [
    {
        id: 1,
        titulo: 'Biblioteca Online de Livros',
        descricao: 'Plataforma completa desenvolvida com PHP + MySQL. Inclui busca avançada, reserva de livros e painel administrativo.',
        imagens: [
            'Imagem_projectos/Biblioteca/Screenshot (560).png',
            'Imagem_projectos/Biblioteca/Screenshot (562).png',
            'Imagem_projectos/Biblioteca/Screenshot (564).png'
        ]
    },
    {
        id: 2,
        titulo: 'API de E-commerce',
        descricao: 'API RESTful construída com Laravel, autenticação JWT e integração com WhatsApp Business API.',
        imagens: [
            'Imagem_projectos/API de E-commerce/Screenshot (541)-RUTE97.png',
            'Imagem_projectos/API de E-commerce/Screenshot (541).png',
            'Imagem_projectos/API de E-commerce/Screenshot (545).png',
            'Imagem_projectos/API de E-commerce/Screenshot (565).png',
            'Imagem_projectos/API de E-commerce/Screenshot (566).png',
            'Imagem_projectos/API de E-commerce/Screenshot (567).png',
            'Imagem_projectos/API de E-commerce/Screenshot (568).png'
        ]
    },
    {
        id: 3,
        titulo: 'Aplicação de Delivery de Comida',
        descricao: 'Sistema completo de delivery feito em PHP Laravel. Inclui cadastro de restaurantes, cardápio dinâmico, integração de pagamentos e rastreio em tempo real.',
        imagens: [
            'Imagem_projectos/festfood/Screenshot (569).png',
            'Imagem_projectos/festfood/Screenshot (570).png',
            'Imagem_projectos/festfood/Screenshot (572).png',
            'Imagem_projectos/festfood/Screenshot (573).png',
            'Imagem_projectos/festfood/Screenshot (574).png',
            'Imagem_projectos/festfood/Screenshot (575).png',
            'Imagem_projectos/festfood/Screenshot (576).png',
            'Imagem_projectos/festfood/Screenshot (577).png'
        ]
    },
    {
        id: 4,
        titulo: 'Plataforma Escolar de Gestão',
        descricao: 'Plataforma educacional desenvolvida com Laravel para gestão escolar, incluindo alunos, professores e notas.',
        imagens: [
            'Imagem_projectos/Site escolar/Screenshot (550).png',
            'Imagem_projectos/Site escolar/Screenshot (551).png',
            'Imagem_projectos/Site escolar/Screenshot (552).png',
            'Imagem_projectos/Site escolar/Screenshot (553).png',
            'Imagem_projectos/Site escolar/Screenshot (554).png',
            'Imagem_projectos/Site escolar/Screenshot (555).png',
            'Imagem_projectos/Site escolar/Screenshot (556).png',
            'Imagem_projectos/Site escolar/Screenshot (557).png',
            'Imagem_projectos/Site escolar/Screenshot (558).png',
            'Imagem_projectos/Site escolar/Screenshot (559).png'
        ]
    }
];

class GaleriaProjecto {
    constructor() {
        this.currentProjectId = null;
        this.currentImageIndex = 0;
        this.init();
    }

    init() {
        // Adiciona event listeners a todos os botões "Ver Projeto"
        const botoesProjecto = document.querySelectorAll('.btn-project');
        botoesProjecto.forEach((botao, index) => {
            botao.addEventListener('click', (e) => {
                e.preventDefault();
                this.abrirGaleria(index);
            });
        });

        // Fecha galeria ao clicar no overlay ou no botão X
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close')) {
                this.fecharGaleria();
            }
        });

        // Navegação do teclado
        document.addEventListener('keydown', (e) => {
            if (this.currentProjectId !== null) {
                if (e.key === 'ArrowLeft') this.imagemAnterior();
                if (e.key === 'ArrowRight') this.proximaImagem();
                if (e.key === 'Escape') this.fecharGaleria();
            }
        });
    }

    abrirGaleria(indiceProjecto) {
        this.currentProjectId = indiceProjecto;
        this.currentImageIndex = 0;
        
        const projeto = projetos[indiceProjecto];
        
        // Cria o modal da galeria
        const modal = this.criarModal(projeto);
        document.body.appendChild(modal);
        
        // Animação de entrada
        setTimeout(() => {
            modal.classList.add('ativo');
        }, 10);
        
        // Atualiza a imagem
        this.atualizarImagem();
        
        // Event listeners para navegação
        const prevBtn = modal.querySelector('.galeria-anterior');
        const nextBtn = modal.querySelector('.galeria-proxima');
        const dots = modal.querySelectorAll('.galeria-dot');
        
        prevBtn.addEventListener('click', () => this.imagemAnterior());
        nextBtn.addEventListener('click', () => this.proximaImagem());
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => this.irParaImagem(i));
        });
    }

    criarModal(projeto) {
        const modal = document.createElement('div');
        modal.className = 'modal-galeria';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="galeria-container">
                <button class="modal-close" aria-label="Fechar galeria">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="galeria-conteudo">
                    <div class="galeria-wrapper">
                        <div class="galeria-imagens">
                            ${projeto.imagens.map((img, i) => `
                                <img src="${img}" alt="${projeto.titulo} - Imagem ${i + 1}" 
                                     class="galeria-img ${i === 0 ? 'ativa' : ''}"
                                     loading="lazy">
                            `).join('')}
                        </div>
                        
                        <!-- Botões de navegação -->
                        <button class="galeria-anterior" aria-label="Imagem anterior">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <button class="galeria-proxima" aria-label="Próxima imagem">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                        
                        <!-- Contador de imagens -->
                        <div class="galeria-contador">
                            <span class="contador-atual">1</span> / <span class="contador-total">${projeto.imagens.length}</span>
                        </div>
                        
                        <!-- Dots de navegação -->
                        <div class="galeria-dots">
                            ${projeto.imagens.map((_, i) => `
                                <button class="galeria-dot ${i === 0 ? 'ativa' : ''}" 
                                        aria-label="Ir para imagem ${i + 1}"></button>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Informações do projeto -->
                    <div class="galeria-info">
                        <h2>${projeto.titulo}</h2>
                        <p>${projeto.descricao}</p>
                    </div>
                </div>
            </div>
        `;
        
        return modal;
    }

    atualizarImagem() {
        const modal = document.querySelector('.modal-galeria');
        if (!modal) return;
        
        const projeto = projetos[this.currentProjectId];
        const imgs = modal.querySelectorAll('.galeria-img');
        const dots = modal.querySelectorAll('.galeria-dot');
        
        // Remove classe ativa de todas as imagens
        imgs.forEach(img => img.classList.remove('ativa'));
        dots.forEach(dot => dot.classList.remove('ativa'));
        
        // Adiciona classe ativa à imagem atual
        imgs[this.currentImageIndex].classList.add('ativa');
        dots[this.currentImageIndex].classList.add('ativa');
        
        // Atualiza contador
        modal.querySelector('.contador-atual').textContent = this.currentImageIndex + 1;
    }

    proximaImagem() {
        const projeto = projetos[this.currentProjectId];
        this.currentImageIndex = (this.currentImageIndex + 1) % projeto.imagens.length;
        this.atualizarImagem();
    }

    imagemAnterior() {
        const projeto = projetos[this.currentProjectId];
        this.currentImageIndex = (this.currentImageIndex - 1 + projeto.imagens.length) % projeto.imagens.length;
        this.atualizarImagem();
    }

    irParaImagem(indice) {
        this.currentImageIndex = indice;
        this.atualizarImagem();
    }

    fecharGaleria() {
        const modal = document.querySelector('.modal-galeria');
        if (modal) {
            modal.classList.remove('ativo');
            setTimeout(() => {
                modal.remove();
                this.currentProjectId = null;
            }, 300);
        }
    }
}

// Inicializa quando o DOM está pronto
document.addEventListener('DOMContentLoaded', () => {
    new GaleriaProjecto();
});
