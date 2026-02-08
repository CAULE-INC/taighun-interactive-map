// Interactive Map Application
class InteractiveMap {
    constructor() {
        this.mapsData = null;
        this.currentMapId = null;
        this.navigationHistory = [];

        // DOM Elements
        this.mapImage = document.getElementById('map-image');
        this.mapContainer = document.getElementById('map-container');
        this.mapTitle = document.getElementById('map-title');
        this.mapDescription = document.getElementById('map-description');
        this.mapInfo = document.getElementById('map-info');
        this.breadcrumb = document.getElementById('breadcrumb');
        this.btnBack = document.getElementById('btn-back');

        this.init();
    }

    async init() {
        try {
            this.mapsData = {
                "maps": {
                    "ibexus": {
                        "id": "ibexus",
                        "name": "Continente de Ibexus",
                        "image": "images/ibexus.jpg",
                        "description": "Continente de Ibexus",
                        "info": `“Abrigando nações tão fortes e antigas quanto a magia de suas terras, o continente de Íbexus 
                                — ou Galdiivia, a Terra Sagrada — representa o berço da crença nos Quatro Deuses, seres celestiais que 
                                simbolizam o contraste e o equilíbrio entre os incontáveis fenômenos do mundo. Criadores da realidade e 
                                do universo, cada entidade, antes de ascender às dimensões intocadas por seus intentos, assumiu um papel 
                                crucial na preservação de tudo que constitui a tecitura de seu Plano Compreensível, assim como a evolução 
                                da humanidade, a legítima herdeira do propósito divino. Através da Sanidade — a energia que os Deuses respiram 
                                e o elemento cósmico que interliga todas as criações e concepções, tangíveis e intangíveis —, a religião galdiivita 
                                permanece como um arauto da gênese sagrada. Logo, entendê-la é o mesmo que compreender as raízes de um mundo que já foi um deus.”`,
                        "clickableAreas": [
                            {
                                "name": "Dragor, a Grande Nação Vermelha",
                                "x": 1220,
                                "y": 1150,
                                "radius": 70,
                                "linkedMap": "dragor",
                                "tooltip": "Dragor, a Grande Nação Vermelha"
                            },
                            {
                                "name": "Floresta Devoradora",
                                "x": 1125,
                                "y": 980,
                                "radius": 70,
                                "linkedMap": "florestaDevoradora",
                                "tooltip": "Floresta Devoradora"
                            },
                            {
                                "name": "Arandur, a Planície da Grande Montanha",
                                "x": 1005,
                                "y": 820,
                                "radius": 70,
                                "linkedMap": "arandur",
                                "tooltip": "Arandur, a Planície da Grande Montanha"
                            },
                            {
                                "name": "Gryndsted, o Berço da Prata",
                                "x": 1315,
                                "y": 345,
                                "radius": 70,
                                "linkedMap": "gryndsted",
                                "tooltip": "Gryndsted, o Berço da Prata"
                            },
                            {
                                "name": "Montanhas Gélidas",
                                "x": 1475,
                                "y": 205,
                                "radius": 70,
                                "linkedMap": "montanhasGelidas",
                                "tooltip": "Montanhas Gélidas"
                            },
                            {
                                "name": "Faraborg, o Sonho dos Ébrios",
                                "x": 1250,
                                "y": 655,
                                "radius": 70,
                                "linkedMap": "faraborg",
                                "tooltip": "Faraborg, o Sonho dos Ébrios"
                            },
                            {
                                "name": "Svallgen, a Província dos Homens do Sal",
                                "x": 1550,
                                "y": 715,
                                "radius": 70,
                                "linkedMap": "svallgen",
                                "tooltip": "Svallgen, a Província dos Homens do Sal"
                            },
                            {
                                "name": "Heraning, a Cidade sem Rei",
                                "x": 908,
                                "y": 655,
                                "radius": 70,
                                "linkedMap": "heraning",
                                "tooltip": "Heraning, a Cidade sem Rei"
                            },
                            {
                                "name": "Mahrstal, o Reino da Floresta",
                                "x": 670,
                                "y": 495,
                                "radius": 70,
                                "linkedMap": "mahrstal",
                                "tooltip": "Mahrstal, o Reino da Floresta"
                            },
                            {
                                "name": "Floresta Mahrstalli",
                                "x": 970,
                                "y": 455,
                                "radius": 70,
                                "linkedMap": "florestaMahrstalli",
                                "tooltip": "Floresta Mahrstalli"
                            },
                            {
                                "name": "Ebeltar, o Burgo Dourado",
                                "x": 430,
                                "y": 850,
                                "radius": 70,
                                "linkedMap": "ebeltar",
                                "tooltip": "Ebeltar, o Burgo Dourado"
                            },
                            {
                                "name": "Birkaerod, o Reino do Guerreiro",
                                "x": 720,
                                "y": 1120,
                                "radius": 70,
                                "linkedMap": "birkaerod",
                                "tooltip": "Birkaerod, o Reino do Guerreiro"
                            },
                            {
                                "name": "Gunn’Doh’Ine, o Lar dos Demônios",
                                "x": 680,
                                "y": 1310,
                                "radius": 70,
                                "linkedMap": "gunndohine",
                                "tooltip": "Gunn’Doh’Ine, o Lar dos Demônios"
                            }
                        ]
                    },
                    "gunndohine": {
                        "id": "gunndohine",
                        "name": "Gunn’Doh’Ine, o Lar dos Demônios",
                        "image": "images/gunndohine.png",
                        "description": "Gunn’Doh’Ine, o Lar dos Demônios",
                        "info": `Antes seduzidos pelas terras imperiais, os cavaleiros do sul romperam seus laços com o mundo conhecido e recolheram-se às vastas estepes, onde o outrora vibrante idioma do Povo de Bronze foi sufocado por um silêncio ritualístico e opressor. O culto aos Quatro Iluminados — marcado pela piedade do Carneiro, a prudência da Coruja e a vontade de Gnatos — degenerou-se na adoração fanática ao sangue do Morcego, enquanto a Língua dos Enterrados, antes domada pelos impérios, passou a sussurrar verdades proibidas por meio da magia madanesa. Com o surgimento de uma cordilheira negra, pontiaguda como uma coroa de obsidiana que devorou as praias do sul, Birkaerod entrou em declínio: memórias se perdiam, garanhões rareavam e os Lordes dos Corcéis abandonavam seus deuses. Quando a Ordem dos Caçadores tentou erradicar o idioma profano, encontrou apenas a Bruma Sanguinária — uma névoa vermelha, metálica e nauseante que engoliu o Lar dos Cavaleiros. Desde então, a região permanece isolada, vigiada e intocada, pois todas as expedições enviadas às planícies corrompidas retornaram apenas como silêncio. Nada se sabe sobre o destino das gerações birkaerodianas que viveram sob a Bruma, exceto que as antigas tribos do sul jamais emergiram como eram — mas como algo profundamente perverso.`,
                        "parentMap": "ibexus",
                        "clickableAreas": []
                    },
                    "dragor": {
                        "id": "dragor",
                        "name": "Dragor, a Grande Nação Vermelha",
                        "image": "images/dragor.png",
                        "description": "Dragor, a Grande Nação Vermelha",
                        "info": `Ainda que suas pupilas draconianas pudessem alcançar todos os limites de seu reino, o primeiro rei era incapaz de enxergar a redenção contida naqueles que foram castigados pelas divindades, vistos por Dragor como figuras bestiais que poderiam perpetrar os mesmos horrores do Porco Tirano. Os Descendentes, termo designado pelo rei aos vampiros, aos feiticeiros e àqueles que carregam a maldição da Fera da Lua, não seriam agraciados com a mesma tolerância de Faraborg, e para que suas terras não recebessem a macula de tamanha escória, as divisas da Nação Vermelha seriam rigorosamente protegidas e fiscalizadas, originando o regimento dos infames Fronteiriços de Ferro. Considerado o último grande reino antecessor à Grande Insanidade, Dragor prevalece como uma gigante rubente entre os Seis Reinos de Íbexus. Seu estandarte carmesim, coroado pela pálida presença alada de Tefandrus, estende sua soberania desde as belas praias do sul até as majestosas planícies do norte dragoriano. A Cidade Branca, sinônimo da mais alta riqueza e lar da Escola de Magia Militar do Dragão, oferece seus grandes cardumes, metais raros, pedras firmes e fazendas prósperas às outras nações em troca de imparáveis rios de ouro que desembocam no litoral comercial acima das águas infinitas. Soberanas e espumantes, as ondas do Mar Dragoriano trazem brisas apenas sentidas pelos verdadeiros súditos da família Dragoromund, donos de áureos horizontes que honram a memória dos antigos Clãs Vermelhos.`,
                        "parentMap": "ibexus",
                        "clickableAreas": []
                    },
                    "faraborg": {
                        "id": "faraborg",
                        "name": "Faraborg, o Sonho dos Ébrios",
                        "image": "images/faraborg.png",
                        "description": "Faraborg, o Sonho dos Ébrios",
                        "info": `Moldado por força e astúcia, o reino de Faraborg é o lar dos guerreiros mais valentes do continente, destinados à glória em terras estrangeiras ou à honra defendendo sua pátria. Em ambos os casos, os merecedores de tal triunfo recebem o título de Meiks — ou Filhos, uma tradução do Canantharim para a variação leste do Antigo Madanês. Sua heráldica é marcada pelo Cálice da União, uma peça que antes simbolizava a influência da casa Kopen, mas que se tornou fundamental em todos os matrimônios Borgunianos. O Rito do Urso e da Raposa — também conhecido como o Vínculo Verde e Violeta — inspirado na cultura madanesa, declara a relação entre o homem e a mulher por meio da representação animalesca de seus atributos mais valorizados e de seu papel na sociedade do leste galdiivita. O comércio de Faraborg, malgrado proveniente de pedras, madeira, caça e minerais, tornou-se renomado pelo formidável talento de seus artesãos. Não há um reino em Galdiivia que recuse os adornos e serviços do povo borguniano, inventivo nas artes da ourivesaria, metalurgia, marcenaria, alfaiataria e, principalmente, fermentaria. Atualmente, em homenagem às sublimes bebidas atribuídas ao reino, Faraborg conquistou o título popular de ‘O Sonho dos Ébrios’.`,
                        "parentMap": "ibexus",
                        "clickableAreas": []
                    },
                    "heraning": {
                        "id": "heraning",
                        "name": "Heraning, a Cidade sem Rei",
                        "image": "images/heraning.png",
                        "description": "Heraning, a Cidade sem Rei",
                        "info": `No outono de 702 DGI, todos os Seis Reinos receberam notícias da triunfante fundação de Heraning, a Cidade sem Rei. Seus fundadores, oriundos de tantos lugares, redigiram intrincados documentos que apagaram suas origens e renovaram suas identidades, o que permitiu o surgimento de uma cultura nacional desde o erguimento de seus primeiros muros de madeira. Observados por Lohullin, o enorme lobo pálido que desafiava o silêncio da noite com seus lamentos uivantes, os cidadãos de Heraning rapidamente o entronizaram em sua heráldica. De seus grandes armazéns e rústicas estalagens, sustentariam sua digna economia, fiscalizada pelas Mentes de Noerida até que a região estivesse pronta para uma nova regência. Apesar de afrontar as famílias mais poderosas do continente, o nome do novo burgo precisava afastá-las da cobiça esperada de suas grandes nações, e a posse da cidade permanece entre os maiores assuntos das conspirações galdiivitas até os dias atuais. De fato, a presença de um oficial moderador refreou imensamente os abusos dos agiotas, e aqueles que conseguiram manter suas operações, triunfantes após traírem a concorrência, fundaram os dois grandes distritos do burgo: a Alfaiataria do Leste, monopolizando a confecção de tecidos e vestimentas, e a Cutelaria do Oeste, dominando a produção de lâminas e ferramentas. Entre agulhas e facões, a Torre do Xerife se ergue como um aviso de que o destino dos criminosos apenas pode ser encontrado abaixo dela. Porém, até os dias atuais, ninguém é capaz de dizer por quanto tempo os Onzeneiros tolerarão as interferências da lei na organização de seus crimes.`,
                        "parentMap": "ibexus",
                        "clickableAreas": []
                    }
                },
                "startingMap": "ibexus"
            }
            // Load starting map
            this.loadMap(this.mapsData.startingMap);

            // Setup event listeners
            this.setupEventListeners();

        } catch (error) {
            console.error('Error initializing map:', error);
            this.mapTitle.textContent = 'Error loading maps';
            this.mapDescription.textContent = 'Could not load map configuration. Please check that maps.json exists.';
        }
    }

    setupEventListeners() {
        this.btnBack.addEventListener('click', () => this.goBack());
    }

    loadMap(mapId) {
        const mapData = this.mapsData.maps[mapId];

        if (!mapData) {
            console.error(`Map "${mapId}" not found`);
            return;
        }

        // Update current map
        this.currentMapId = mapId;

        // Add to navigation history
        if (this.navigationHistory.length === 0 ||
            this.navigationHistory[this.navigationHistory.length - 1] !== mapId) {
            this.navigationHistory.push(mapId);
        }

        // Update UI
        this.mapTitle.textContent = mapData.name;
        this.mapDescription.textContent = mapData.description;
        if (this.mapInfo) {
            this.mapInfo.textContent = mapData.info || 'Clique nas áreas destacadas para explorar diferentes locais';
        }
        this.mapImage.src = mapData.image;

        // Update breadcrumb
        this.updateBreadcrumb();

        // Update back button state
        this.btnBack.disabled = !mapData.parentMap;

        // Clear existing clickable areas
        this.clearClickableAreas();

        // Wait for image to load before adding clickable areas
        this.mapImage.onload = () => {
            // Add a small delay to ensure the image is fully rendered
            setTimeout(() => {
                this.addClickableAreas(mapData.clickableAreas);
            }, 100);
        };

        // Handle image load error
        this.mapImage.onerror = () => {
            console.error(`Failed to load image: ${mapData.image}`);
            this.mapTitle.textContent = `${mapData.name} (Image not found)`;
            this.mapDescription.textContent = `Could not load ${mapData.image}. Please add the image file.`;
        };

        // If image is already loaded (cached), trigger the load event
        if (this.mapImage.complete && this.mapImage.naturalWidth > 0) {
            this.mapImage.onload();
        }
    }

    clearClickableAreas() {
        const existingAreas = this.mapContainer.querySelectorAll('.clickable-area, .tooltip');
        existingAreas.forEach(area => area.remove());
    }

    addClickableAreas(areas) {
        if (!areas || areas.length === 0) return;

        areas.forEach(area => {
            const areaElement = document.createElement('div');
            areaElement.className = 'clickable-area';

            // Store the area data for repositioning
            areaElement.dataset.x = area.x;
            areaElement.dataset.y = area.y;
            areaElement.dataset.radius = area.radius;

            // Position based on natural image size and current zoom
            this.positionClickableArea(areaElement, area);

            // Add click handler
            if (area.linkedMap) {
                areaElement.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.loadMap(area.linkedMap);
                });
            }

            // Add tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = area.tooltip || area.name;
            tooltip.style.display = 'none';

            areaElement.addEventListener('mouseenter', (e) => {
                tooltip.style.display = 'block';
                this.updateTooltipPosition(e, tooltip);
            });

            areaElement.addEventListener('mousemove', (e) => {
                this.updateTooltipPosition(e, tooltip);
            });

            areaElement.addEventListener('mouseleave', () => {
                tooltip.style.display = 'none';
            });

            this.mapContainer.appendChild(areaElement);
            this.mapContainer.appendChild(tooltip);
        });
    }

    positionClickableArea(areaElement, area) {
        // Ensure image dimensions are available
        if (!this.mapImage.naturalWidth || !this.mapImage.naturalHeight) {
            console.warn('Image dimensions not available yet');
            return;
        }

        // Get the actual displayed size and position of the image
        const imgRect = this.mapImage.getBoundingClientRect();
        const containerRect = this.mapContainer.getBoundingClientRect();

        // Calculate scale based on actual displayed size vs natural size
        const scaleX = imgRect.width / this.mapImage.naturalWidth;
        const scaleY = imgRect.height / this.mapImage.naturalHeight;

        // Calculate position relative to the image's position within the container
        const offsetX = imgRect.left - containerRect.left;
        const offsetY = imgRect.top - containerRect.top;

        const x = (area.x * scaleX) + offsetX;
        const y = (area.y * scaleY) + offsetY;
        const radius = area.radius * Math.min(scaleX, scaleY);

        areaElement.style.left = `${x - radius}px`;
        areaElement.style.top = `${y - radius}px`;
        areaElement.style.width = `${radius * 2}px`;
        areaElement.style.height = `${radius * 2}px`;

        console.log(`Positioned area at (${x}, ${y}) with radius ${radius}, scale: ${scaleX.toFixed(2)}x${scaleY.toFixed(2)}`);
    }

    updateTooltipPosition(event, tooltip) {
        const containerRect = this.mapContainer.getBoundingClientRect();
        tooltip.style.left = `${event.clientX - containerRect.left + 15}px`;
        tooltip.style.top = `${event.clientY - containerRect.top + 15}px`;
    }

    goBack() {
        const currentMap = this.mapsData.maps[this.currentMapId];
        if (currentMap.parentMap) {
            // Remove current map from history
            this.navigationHistory.pop();
            this.loadMap(currentMap.parentMap);
        }
    }

    updateBreadcrumb() {
        this.breadcrumb.innerHTML = '';

        this.navigationHistory.forEach((mapId, index) => {
            const mapData = this.mapsData.maps[mapId];

            // Add separator if not first item
            if (index > 0) {
                const separator = document.createElement('span');
                separator.className = 'breadcrumb-separator';
                separator.textContent = '>';
                this.breadcrumb.appendChild(separator);
            }

            // Add breadcrumb item
            const item = document.createElement('span');
            item.className = 'breadcrumb-item';
            item.textContent = mapData.name;

            // Make clickable if not current map
            if (index < this.navigationHistory.length - 1) {
                item.style.cursor = 'pointer';
                item.addEventListener('click', () => {
                    // Remove maps after this one from history
                    this.navigationHistory = this.navigationHistory.slice(0, index + 1);
                    this.loadMap(mapId);
                });
            } else {
                item.style.color = '#60a5fa';
                item.style.cursor = 'default';
            }

            this.breadcrumb.appendChild(item);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new InteractiveMap();
});
