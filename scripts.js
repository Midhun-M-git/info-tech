// WhatsApp contact number
const WHATSAPP_NUMBER = '+919633264513';

// PC Builder state
let selectedComponents = {};
let totalPrice = 0;

// Toggle component list visibility
function toggleComponentList(componentType) {
    const componentList = document.getElementById(`${componentType}-list`);
    if (!componentList) return;
    
    // Toggle the clicked component list
    componentList.classList.toggle('active');
    
    // Update icon rotation
    const icon = componentList.previousElementSibling.querySelector('i');
    if (icon) {
        icon.style.transform = componentList.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
    }
    
    // If opening this list, close others
    if (componentList.classList.contains('active')) {
        document.querySelectorAll('.component-list').forEach(list => {
            if (list !== componentList) {
                list.classList.remove('active');
                const otherIcon = list.previousElementSibling.querySelector('i');
                if (otherIcon) {
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            }
        });
    }
}

// Filter components
function filterComponents(componentType) {
    const input = document.querySelector(`#${componentType}-list .component-search input`);
    const filter = input.value.toLowerCase();
    const items = document.querySelectorAll(`#${componentType}-items .component-item`);
    
    items.forEach(item => {
        const name = item.querySelector('.item-name').textContent.toLowerCase();
        const specs = item.querySelector('.item-specs').textContent.toLowerCase();
        if (name.includes(filter) || specs.includes(filter)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
}

// Select component
function selectComponent(componentType, element) {
    // Update selected item text
    const selectedText = document.getElementById(`${componentType}-selected`);
    const itemName = element.querySelector('.item-name').textContent;
    const itemPrice = element.querySelector('.item-price').textContent;
    selectedText.textContent = itemName;
    
    // Store selection
    selectedComponents[componentType] = {
        name: itemName,
        price: parseFloat(itemPrice.replace('₹', '').replace(',', ''))
    };
    
    // Update total price
    updateTotalPrice();
    
    // Close the list
    toggleComponentList(componentType);
    
    // Check compatibility
    checkCompatibility();
}

// Update total price
function updateTotalPrice() {
    totalPrice = Object.values(selectedComponents).reduce((sum, component) => sum + component.price, 0);
    const totalElement = document.getElementById('total-price');
    if (totalElement) {
        totalElement.textContent = `₹${totalPrice.toLocaleString()}`;
    }
}

// Check compatibility
function checkCompatibility() {
    const warnings = [];
    const warningsElement = document.getElementById('compatibility-warnings');
    
    if (selectedComponents.processor && selectedComponents.motherboard) {
        const cpu = selectedComponents.processor.name.toLowerCase();
        const mobo = selectedComponents.motherboard.name.toLowerCase();
        
        // Check Intel/AMD compatibility
        if ((cpu.includes('intel') && !mobo.includes('z790')) ||
            (cpu.includes('amd') && !mobo.includes('x670'))) {
            warnings.push('⚠️ CPU and motherboard may not be compatible. Please check socket compatibility.');
        }
    }
    
    if (selectedComponents.gpu && selectedComponents.psu) {
        const gpu = selectedComponents.gpu.name.toLowerCase();
        if (gpu.includes('rtx 4090') && !selectedComponents.psu.name.toLowerCase().includes('1000w')) {
            warnings.push('⚠️ RTX 4090 requires at least a 1000W power supply.');
        }
    }
    
    // Display warnings
    if (warningsElement) {
        warningsElement.innerHTML = warnings.length ? warnings.join('<br>') : '';
    }
}

// Generate order message
function generateOrderMessage() {
    let message = 'My PC Build Configuration:\n\n';
    
    for (const [type, component] of Object.entries(selectedComponents)) {
        message += `${type.toUpperCase()}: ${component.name} - ₹${component.price.toLocaleString()}\n`;
    }
    
    message += `\nTotal Price: ₹${totalPrice.toLocaleString()}`;
    return message;
}

// Share build on WhatsApp
function shareBuild() {
    const message = generateOrderMessage();
    const whatsappNumber = '+919633264513';
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

// Initialize PC Builder
document.addEventListener('DOMContentLoaded', () => {
    // Add click event listeners to component headers
    document.querySelectorAll('.component-header').forEach(header => {
        const componentType = header.closest('.component-section')?.getAttribute('data-component');
        if (componentType) {
            header.addEventListener('click', () => toggleComponentList(componentType));
        }
    });
    
    // Add search functionality
    document.querySelectorAll('.component-search input').forEach(input => {
        input.addEventListener('input', () => {
            const componentType = input.closest('.component-section')?.getAttribute('data-component');
            if (componentType) {
                filterComponents(componentType);
            }
        });
    });
    
    // Initialize share button
    const shareButton = document.querySelector('.share-build');
    if (shareButton) {
        shareButton.addEventListener('click', shareBuild);
    }
});

// PC Parts Database with detailed specifications and prices
const pcParts = {
    processors: {
        intel: [
            { name: "Intel Core i9-14900K", price: 589.99, features: "6.0GHz, 24 Cores, 32 Threads, 36MB Cache, PCIe 5.0", socket: "LGA 1700" },
            { name: "Intel Core i7-14700K", price: 419.99, features: "5.6GHz, 20 Cores, 28 Threads, 33MB Cache, PCIe 5.0", socket: "LGA 1700" },
            { name: "Intel Core i5-14600K", price: 319.99, features: "5.3GHz, 14 Cores, 20 Threads, 24MB Cache, PCIe 5.0", socket: "LGA 1700" },
            { name: "Intel Core i9-13900KS", price: 729.99, features: "5.8GHz, 24 Cores, 32 Threads, 36MB Cache, PCIe 5.0", socket: "LGA 1700" },
            { name: "Intel Core i7-13700K", price: 389.99, features: "5.4GHz, 16 Cores, 24 Threads, 30MB Cache, PCIe 5.0", socket: "LGA 1700" }
        ],
        amd: [
            { name: "AMD Ryzen 9 7950X3D", price: 699.99, features: "5.7GHz, 16 Cores, 32 Threads, 144MB Cache, PCIe 5.0", socket: "AM5" },
            { name: "AMD Ryzen 9 7900X", price: 549.99, features: "5.6GHz, 12 Cores, 24 Threads, 76MB Cache, PCIe 5.0", socket: "AM5" },
            { name: "AMD Ryzen 7 7800X3D", price: 449.99, features: "5.0GHz, 8 Cores, 16 Threads, 104MB Cache, PCIe 5.0", socket: "AM5" },
            { name: "AMD Ryzen 7 7700X", price: 349.99, features: "5.4GHz, 8 Cores, 16 Threads, 40MB Cache, PCIe 5.0", socket: "AM5" },
            { name: "AMD Ryzen 5 7600X", price: 299.99, features: "5.3GHz, 6 Cores, 12 Threads, 38MB Cache, PCIe 5.0", socket: "AM5" }
        ]
    },
    motherboards: {
        intel: [
            { name: "ASUS ROG Maximus Z790 Hero", price: 72999, features: "DDR5-7800+, 5x M.2, WiFi 6E, 20+1 Power Stages, Thunderbolt 4", socket: "LGA 1700" },
            { name: "MSI MEG Z790 ACE", price: 69999, features: "DDR5-7800+, 4x M.2, WiFi 6E, 24+1+2 Power Stages", socket: "LGA 1700" },
            { name: "GIGABYTE Z790 AORUS Master", price: 64999, features: "DDR5-7600, 5x M.2, WiFi 6E, 20+1+2 Power Stages, 10G LAN", socket: "LGA 1700" },
            { name: "ASRock Z790 Taichi", price: 59999, features: "DDR5-7000+, 4x M.2, WiFi 6E, 24+1+2 Power Stages", socket: "LGA 1700" },
            { name: "ASUS ROG STRIX Z790-E Gaming", price: 54999, features: "DDR5-7200, 4x M.2, WiFi 6E, 16+1 Power Stages", socket: "LGA 1700" },
            { name: "MSI MPG Z790 Carbon WiFi", price: 44999, features: "DDR5-7200, 4x M.2, WiFi 6E, 19+1+1 Power Stages", socket: "LGA 1700" },
            { name: "Gigabyte Z790 AORUS Elite AX", price: 39999, features: "DDR5-7200, 4x M.2, WiFi 6E, 16+1+2 Power Stages", socket: "LGA 1700" },
            { name: "MSI MAG B760 Tomahawk WiFi", price: 24999, features: "DDR5-6800, 3x M.2, WiFi 6E, 14+1+1 Power Stages", socket: "LGA 1700" },
            { name: "ASUS TUF Gaming B660-PLUS WiFi", price: 19999, features: "DDR4-5333, 3x M.2, WiFi 6, 12+1 Power Stages", socket: "LGA 1700" }
        ],
        amd: [
            { name: "ASUS ROG Crosshair X670E Hero", price: 69999, features: "DDR5-6400+, 5x M.2, WiFi 6E, 18+2 Power Stages, Thunderbolt 4", socket: "AM5" },
            { name: "Gigabyte X670E AORUS Master", price: 64999, features: "DDR5-6400, 4x M.2, WiFi 6E, 16+2+2 Power Stages, 10G LAN", socket: "AM5" },
            { name: "MSI MEG X670E ACE", price: 59999, features: "DDR5-6600+, 5x M.2, WiFi 6E, 22+2+1 Power Stages", socket: "AM5" },
            { name: "ASRock X670E Taichi", price: 54999, features: "DDR5-6600+, 4x M.2, WiFi 6E, 24+2+1 Power Stages", socket: "AM5" },
            { name: "MSI MPG X670E Carbon WiFi", price: 44999, features: "DDR5-6400, 4x M.2, WiFi 6E, 18+2+1 Power Stages", socket: "AM5" },
            { name: "ASUS TUF Gaming X670E-Plus", price: 34999, features: "DDR5-6400, 4x M.2, WiFi 6, 14+2 Power Stages", socket: "AM5" },
            { name: "ASRock B650E Steel Legend WiFi", price: 29999, features: "DDR5-6400, 3x M.2, WiFi 6E, 14+2+1 Power Stages", socket: "AM5" },
            { name: "MSI MAG B650 Mortar WiFi", price: 24999, features: "DDR5-6400, 3x M.2, WiFi 6E, 12+2+1 Power Stages", socket: "AM5" },
            { name: "MSI MAG B550 TOMAHAWK", price: 17999, features: "DDR4-5100, 2x M.2, 12+2 Power Stages, 2.5G LAN", socket: "AM4" },
            { name: "ASUS ROG STRIX B550-F Gaming WiFi", price: 21999, features: "DDR4-5100, 2x M.2, WiFi 6, 12+2 Power Stages", socket: "AM4" },
            { name: "Gigabyte B550 AORUS PRO AC", price: 19999, features: "DDR4-5200, 2x M.2, WiFi 6, 12+2 Power Stages", socket: "AM4" },
            { name: "ASRock B550 Steel Legend", price: 16999, features: "DDR4-4733, 2x M.2, 12+2 Power Stages", socket: "AM4" }
        ]
    },
    ram: [
        // DDR5 High-End
        { name: "G.SKILL Trident Z5 RGB 32GB", price: 34999, features: "DDR5-7600, CL36, RGB, Dual Channel Kit", type: "DDR5" },
        { name: "Corsair Dominator Platinum RGB 64GB", price: 49999, features: "DDR5-6600, CL32, RGB, Dual Channel Kit", type: "DDR5" },
        { name: "TeamGroup T-Force Delta RGB 32GB", price: 29999, features: "DDR5-6400, CL32, RGB, Dual Channel Kit", type: "DDR5" },
        { name: "Kingston Fury Beast RGB 32GB", price: 27999, features: "DDR5-6000, CL36, RGB, Dual Channel Kit", type: "DDR5" },
        { name: "Crucial 64GB", price: 44999, features: "DDR5-5600, CL46, Dual Channel Kit", type: "DDR5" },
        // DDR5 Mid-Range
        { name: "G.SKILL Ripjaws S5 32GB", price: 24999, features: "DDR5-6000, CL36, Dual Channel Kit", type: "DDR5" },
        { name: "Corsair Vengeance 32GB", price: 22999, features: "DDR5-5600, CL36, Dual Channel Kit", type: "DDR5" },
        { name: "TeamGroup T-Force Vulcan 32GB", price: 21999, features: "DDR5-5200, CL40, Dual Channel Kit", type: "DDR5" },
        { name: "Kingston Fury Beast 32GB", price: 19999, features: "DDR5-4800, CL38, Dual Channel Kit", type: "DDR5" },
        // DDR4 High-End
        { name: "G.SKILL Trident Z Royal 32GB", price: 24999, features: "DDR4-4000, CL16, RGB, Dual Channel Kit", type: "DDR4" },
        { name: "Corsair Dominator Platinum RGB 32GB", price: 22999, features: "DDR4-3600, CL14, RGB, Dual Channel Kit", type: "DDR4" },
        { name: "TeamGroup T-Force Xtreem ARGB 32GB", price: 21999, features: "DDR4-3600, CL14, RGB, Dual Channel Kit", type: "DDR4" },
        // DDR4 Mid-Range
        { name: "G.SKILL Ripjaws V 32GB", price: 14999, features: "DDR4-3600, CL16, Dual Channel Kit", type: "DDR4" },
        { name: "Corsair Vengeance LPX 32GB", price: 13999, features: "DDR4-3200, CL16, Dual Channel Kit", type: "DDR4" },
        { name: "Crucial Ballistix 32GB", price: 12999, features: "DDR4-3200, CL16, Dual Channel Kit", type: "DDR4" }
    ],
    storage: [
        // PCIe 5.0 NVMe SSDs
        { name: "Crucial T700 2TB", price: 39999, features: "PCIe 5.0 NVMe, 12400/11800 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Gigabyte AORUS Gen5 2TB", price: 37999, features: "PCIe 5.0 NVMe, 12400/11800 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 4.0 NVMe SSDs High-End
        { name: "Samsung 990 PRO 2TB", price: 29999, features: "PCIe 4.0 NVMe, 7450/6900 MB/s, MLC NAND, 2TB", type: "M.2" },
        { name: "WD Black SN850X 2TB", price: 27999, features: "PCIe 4.0 NVMe, 7300/6600 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Seagate FireCuda 530 2TB", price: 28999, features: "PCIe 4.0 NVMe, 7300/6900 MB/s, 3D TLC, 2TB", type: "M.2" },
        { name: "Corsair Force MP600 PRO 2TB", price: 26999, features: "PCIe 4.0 NVMe, 7100/6800 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 4.0 NVMe SSDs Mid-Range
        { name: "SK hynix Platinum P41 2TB", price: 24999, features: "PCIe 4.0 NVMe, 7000/6500 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Crucial P5 Plus 2TB", price: 22999, features: "PCIe 4.0 NVMe, 6600/5000 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "MSI SPATIUM M470 2TB", price: 21999, features: "PCIe 4.0 NVMe, 5500/4500 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 3.0 NVMe SSDs
        { name: "Samsung 970 EVO Plus 2TB", price: 19999, features: "PCIe 3.0 NVMe, 3500/3300 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "WD Black SN750 2TB", price: 18999, features: "PCIe 3.0 NVMe, 3400/2900 MB/s, TLC NAND, 2TB", type: "M.2" },
        // SATA SSDs
        { name: "Samsung 870 EVO 2TB", price: 16999, features: "SATA III, 560/530 MB/s, TLC NAND, 2TB", type: "2.5\" SATA" },
        { name: "Crucial MX500 2TB", price: 15999, features: "SATA III, 560/510 MB/s, TLC NAND, 2TB", type: "2.5\" SATA" },
        // Hard Drives
        { name: "Seagate Barracuda 4TB", price: 8999, features: "5400 RPM, 256MB Cache, CMR", type: "3.5\" HDD" },
        { name: "WD Blue 4TB", price: 8499, features: "5400 RPM, 256MB Cache, CMR", type: "3.5\" HDD" }
    ],
    graphics: [
        // NVIDIA RTX 40 Series High-End
        { name: "NVIDIA GeForce RTX 4090", price: 169999, features: "24GB GDDR6X, 2.52GHz, 16384 CUDA Cores, DLSS 3, Ray Tracing", power: "450W" },
        { name: "NVIDIA GeForce RTX 4080 SUPER", price: 119999, features: "16GB GDDR6X, 2.51GHz, 10240 CUDA Cores, DLSS 3, Ray Tracing", power: "320W" },
        { name: "NVIDIA GeForce RTX 4070 Ti SUPER", price: 89999, features: "16GB GDDR6X, 2.61GHz, 8448 CUDA Cores, DLSS 3, Ray Tracing", power: "285W" },
        // NVIDIA RTX 40 Series Mid-Range
        { name: "NVIDIA GeForce RTX 4070 SUPER", price: 69999, features: "12GB GDDR6X, 2.48GHz, 7168 CUDA Cores, DLSS 3, Ray Tracing", power: "220W" },
        { name: "NVIDIA GeForce RTX 4070", price: 59999, features: "12GB GDDR6X, 2.48GHz, 5888 CUDA Cores, DLSS 3, Ray Tracing", power: "200W" },
        { name: "NVIDIA GeForce RTX 4060 Ti", price: 44999, features: "8GB GDDR6, 2.54GHz, 4352 CUDA Cores, DLSS 3, Ray Tracing", power: "160W" },
        // AMD RX 7000 Series High-End
        { name: "AMD Radeon RX 7900 XTX", price: 109999, features: "24GB GDDR6, 2.5GHz, 6144 Stream Processors, FSR 3, Ray Tracing", power: "355W" },
        { name: "AMD Radeon RX 7900 XT", price: 89999, features: "20GB GDDR6, 2.4GHz, 5376 Stream Processors, FSR 3, Ray Tracing", power: "315W" },
        { name: "AMD Radeon RX 7800 XT", price: 59999, features: "16GB GDDR6, 2.43GHz, 3840 Stream Processors, FSR 3, Ray Tracing", power: "263W" },
        // AMD RX 7000 Series Mid-Range
        { name: "AMD Radeon RX 7700 XT", price: 44999, features: "12GB GDDR6, 2.54GHz, 3456 Stream Processors, FSR 3, Ray Tracing", power: "245W" },
        { name: "AMD Radeon RX 7600", price: 29999, features: "8GB GDDR6, 2.65GHz, 2048 Stream Processors, FSR 3, Ray Tracing", power: "165W" },
        // NVIDIA RTX 30 Series (Previous Gen)
        { name: "NVIDIA GeForce RTX 3080 Ti", price: 89999, features: "12GB GDDR6X, 1.67GHz, 10240 CUDA Cores, DLSS 2, Ray Tracing", power: "350W" },
        { name: "NVIDIA GeForce RTX 3080", price: 79999, features: "10GB GDDR6X, 1.71GHz, 8704 CUDA Cores, DLSS 2, Ray Tracing", power: "320W" },
        { name: "NVIDIA GeForce RTX 3070", price: 49999, features: "8GB GDDR6, 1.73GHz, 5888 CUDA Cores, DLSS 2, Ray Tracing", power: "220W" },
        // AMD RX 6000 Series (Previous Gen)
        { name: "AMD Radeon RX 6900 XT", price: 69999, features: "16GB GDDR6, 2.25GHz, 5120 Stream Processors, FSR 2, Ray Tracing", power: "300W" },
        { name: "AMD Radeon RX 6800 XT", price: 54999, features: "16GB GDDR6, 2.25GHz, 4608 Stream Processors, FSR 2, Ray Tracing", power: "300W" },
        { name: "AMD Radeon RX 6700 XT", price: 39999, features: "12GB GDDR6, 2.58GHz, 2560 Stream Processors, FSR 2, Ray Tracing", power: "230W" }
    ],
    cases: [
        // Premium Full Tower
        { name: "Lian Li O11 Dynamic EVO", price: 19999, features: "Full Tower, Tempered Glass, 10x 120mm Fan Support, USB-C, Excellent Airflow", size: "Full Tower" },
        { name: "Phanteks Enthoo 719", price: 21999, features: "Full Tower, Dual System Support, 15x 120mm Fan Support, USB-C, High Airflow", size: "Full Tower" },
        { name: "be quiet! Dark Base Pro 900", price: 24999, features: "Full Tower, Modular Design, Wireless Qi Charger, Silent Operation", size: "Full Tower" },
        // Premium Mid Tower
        { name: "Lian Li Lancool III", price: 15999, features: "Mid Tower, Mesh Front Panel, 8x 120mm Fan Support, USB-C, Tool-less Design", size: "Mid Tower" },
        { name: "Fractal Design Meshify 2", price: 16999, features: "Mid Tower, High Airflow Mesh, 9x 120mm Fan Support, USB-C, Modular", size: "Mid Tower" },
        { name: "Corsair 5000D Airflow", price: 17999, features: "Mid Tower, High Airflow Design, 10x 120mm Fan Support, USB-C", size: "Mid Tower" },
        // Mid-Range Mid Tower
        { name: "Phanteks Eclipse P500A", price: 13999, features: "Mid Tower, D-RGB, High Airflow Mesh, 7x 120mm Fan Support", size: "Mid Tower" },
        { name: "be quiet! Pure Base 500DX", price: 12999, features: "Mid Tower, ARGB, High Airflow, 5x 120mm Fan Support", size: "Mid Tower" },
        { name: "Cooler Master TD500 Mesh", price: 11999, features: "Mid Tower, Mesh Front Panel, 6x 120mm Fan Support, ARGB", size: "Mid Tower" },
        // Budget-Friendly Mid Tower
        { name: "Phanteks Eclipse P360A", price: 9999, features: "Mid Tower, D-RGB, Mesh Front Panel, 6x 120mm Fan Support", size: "Mid Tower" },
        { name: "Lian Li LANCOOL 205 Mesh", price: 8999, features: "Mid Tower, Mesh Front Panel, 5x 120mm Fan Support", size: "Mid Tower" },
        { name: "NZXT H510 Flow", price: 9499, features: "Mid Tower, Perforated Front Panel, 4x 120mm Fan Support", size: "Mid Tower" },
        // Compact Mid Tower
        { name: "Fractal Design Pop Air", price: 8499, features: "Compact Mid Tower, High Airflow, 5x 120mm Fan Support", size: "Mid Tower" },
        { name: "Cooler Master NR600", price: 7999, features: "Mid Tower, Mesh Front Panel, 6x 120mm Fan Support", size: "Mid Tower" },
        { name: "Phanteks P300A Mesh", price: 7499, features: "Compact Mid Tower, Mesh Front Panel, 4x 120mm Fan Support", size: "Mid Tower" }
    ],
    power: [
        // Premium High Wattage
        { name: "Corsair AX1600i", price: 54999, features: "1600W, Digital PSU, Full Modular, 10 Year Warranty", efficiency: "80+ Titanium" },
        { name: "be quiet! Dark Power Pro 12", price: 44999, features: "1500W, Full Modular, Silent Wings Fan, 10 Year Warranty", efficiency: "80+ Titanium" },
        { name: "ASUS ROG Thor 1200P2", price: 39999, features: "1200W, OLED Power Display, Full Modular, 10 Year Warranty", efficiency: "80+ Platinum" },
        // High-End
        { name: "Seasonic PRIME TX-1000", price: 34999, features: "1000W, Full Modular, Hybrid Fan Control, 12 Year Warranty", efficiency: "80+ Titanium" },
        { name: "Corsair HX1000i", price: 29999, features: "1000W, Digital PSU, Full Modular, 10 Year Warranty", efficiency: "80+ Platinum" },
        { name: "be quiet! Dark Power 12", price: 27999, features: "850W, Full Modular, Silent Wings Fan, 10 Year Warranty", efficiency: "80+ Platinum" },
        // Mid-Range
        { name: "Seasonic Focus GX-850", price: 19999, features: "850W, Full Modular, Compact Design, 10 Year Warranty", efficiency: "80+ Gold" },
        { name: "Corsair RM850x", price: 18999, features: "850W, Full Modular, Zero RPM Fan Mode, 10 Year Warranty", efficiency: "80+ Gold" },
        { name: "EVGA SuperNOVA 850 G6", price: 17999, features: "850W, Full Modular, Fluid Dynamic Bearing Fan, 10 Year Warranty", efficiency: "80+ Gold" },
        // Budget-Friendly
        { name: "MSI MPG A750GF", price: 12999, features: "750W, Full Modular, 10 Year Warranty", efficiency: "80+ Gold" },
        { name: "Corsair RM750", price: 11999, features: "750W, Full Modular, Modern Standby Compatible, 5 Year Warranty", efficiency: "80+ Gold" },
        { name: "EVGA SuperNOVA 750 GT", price: 10999, features: "750W, Full Modular, 7 Year Warranty", efficiency: "80+ Gold" },
        // Entry Level
        { name: "Seasonic Core GM-650", price: 8999, features: "650W, Semi-Modular, 7 Year Warranty", efficiency: "80+ Gold" },
        { name: "Corsair CX650F", price: 7999, features: "650W, Full Modular, 5 Year Warranty", efficiency: "80+ Bronze" },
        { name: "EVGA 600 BQ", price: 6499, features: "600W, Semi-Modular, 3 Year Warranty", efficiency: "80+ Bronze" }
    ],
    cooling: {
        air: [
            // Premium Air Coolers
            { name: "Noctua NH-D15 chromax.black", price: 12999, features: "Dual Tower, 2x 140mm Fans, 165mm Height, AM5/LGA1700 Compatible", type: "Air" },
            { name: "be quiet! Dark Rock Pro 4", price: 11999, features: "Dual Tower, 1x 135mm + 1x 120mm Fans, 163mm Height, AM5/LGA1700 Compatible", type: "Air" },
            { name: "Deepcool AK620", price: 8999, features: "Dual Tower, 2x 120mm Fans, 160mm Height, AM5/LGA1700 Compatible", type: "Air" },
            // Mid-Range Air Coolers
            { name: "Scythe Fuma 2 Rev.B", price: 7999, features: "Dual Tower, 2x 120mm Fans, 155mm Height, AM5/LGA1700 Compatible", type: "Air" },
            { name: "Thermalright Peerless Assassin 120", price: 5999, features: "Dual Tower, 2x 120mm Fans, 157mm Height, AM5/LGA1700 Compatible", type: "Air" },
            { name: "be quiet! Dark Rock 4", price: 8499, features: "Single Tower, 1x 135mm Fan, 159mm Height, AM5/LGA1700 Compatible", type: "Air" }
        ],
        aio: [
            // Premium AIO Coolers
            { name: "ARCTIC Liquid Freezer II 420", price: 19999, features: "420mm Radiator, 3x 140mm Fans, VRM Fan, 6 Year Warranty", type: "AIO" },
            { name: "Corsair H170i ELITE LCD", price: 29999, features: "420mm Radiator, 3x 140mm RGB Fans, LCD Display, 5 Year Warranty", type: "AIO" },
            { name: "NZXT Kraken Z73", price: 27999, features: "360mm Radiator, 3x 120mm Fans, LCD Display, 6 Year Warranty", type: "AIO" },
            // High-End AIO Coolers
            { name: "Lian Li Galahad 360", price: 17999, features: "360mm Radiator, 3x 120mm RGB Fans, 5 Year Warranty", type: "AIO" },
            { name: "be quiet! Silent Loop 2 360", price: 18999, features: "360mm Radiator, 3x 120mm Silent Wings Fans, 3 Year Warranty", type: "AIO" },
            { name: "EK-AIO Elite 360 D-RGB", price: 21999, features: "360mm Radiator, 6x 120mm D-RGB Fans, 5 Year Warranty", type: "AIO" },
            // Mid-Range AIO Coolers
            { name: "ARCTIC Liquid Freezer II 280", price: 14999, features: "280mm Radiator, 2x 140mm Fans, VRM Fan, 6 Year Warranty", type: "AIO" },
            { name: "Corsair H115i RGB PLATINUM", price: 16999, features: "280mm Radiator, 2x 140mm RGB Fans, 5 Year Warranty", type: "AIO" },
            { name: "MSI MAG CORELIQUID 280R", price: 13999, features: "280mm Radiator, 2x 140mm RGB Fans, 3 Year Warranty", type: "AIO" },
            // Budget AIO Coolers
            { name: "ARCTIC Liquid Freezer II 240", price: 11999, features: "240mm Radiator, 2x 120mm Fans, VRM Fan, 6 Year Warranty", type: "AIO" },
            { name: "Corsair H100x", price: 10999, features: "240mm Radiator, 2x 120mm Fans, 3 Year Warranty", type: "AIO" },
            { name: "be quiet! Pure Loop 240", price: 12999, features: "240mm Radiator, 2x 120mm Pure Wings Fans, 3 Year Warranty", type: "AIO" }
        ]
    },
    peripherals: [
        // Gaming Mice
        {
            id: 'logitech-superlight',
            name: 'Logitech G Pro X Superlight',
            price: 13999,
            specs: {
                type: 'Gaming Mouse',
                sensor: 'HERO 25K',
                weight: '63g',
                wireless: true,
                features: 'Ultralight Design'
            }
        },
        {
            id: 'razer-viper-v2',
            name: 'Razer Viper V2 Pro',
            price: 14999,
            specs: {
                type: 'Gaming Mouse',
                sensor: 'Focus Pro 30K',
                weight: '58g',
                wireless: true,
                features: 'Optical Switches'
            }
        },
        // Gaming Keyboards
        {
            id: 'wooting-60he',
            name: 'Wooting 60HE',
            price: 19999,
            specs: {
                type: 'Gaming Keyboard',
                size: '60%',
                switches: 'Lekker (Hall Effect)',
                features: 'Analog Input',
                rgb: true
            }
        },
        {
            id: 'ducky-one3',
            name: 'Ducky One 3 RGB TKL',
            price: 14999,
            specs: {
                type: 'Gaming Keyboard',
                size: 'TKL',
                switches: 'Cherry MX',
                features: 'Hot-swappable',
                rgb: true
            }
        },
        // Gaming Headsets
        {
            id: 'arctis-nova-pro',
            name: 'SteelSeries Arctis Nova Pro Wireless',
            price: 34999,
            specs: {
                type: 'Gaming Headset',
                wireless: true,
                features: 'Active Noise Cancelling',
                battery: '44 hours',
                connectivity: '2.4GHz & Bluetooth'
            }
        },
        {
            id: 'hyperx-cloud3',
            name: 'HyperX Cloud III',
            price: 11999,
            specs: {
                type: 'Gaming Headset',
                wireless: false,
                features: 'DTS Spatial Audio',
                drivers: '53mm',
                connectivity: 'USB & 3.5mm'
            }
        }
    ]
};

// PC Builder Component Database
const components = {
    processor: [
        // Intel 13th Gen
        {
            id: 'i9-13900KS',
            name: 'Intel Core i9-13900KS',
            price: 79999,
            specs: {
                cores: '24 (8P + 16E)',
                baseSpeed: '3.2 GHz',
                boostSpeed: '6.0 GHz',
                cache: '36MB',
                tdp: '150W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i9-13900K',
            name: 'Intel Core i9-13900K',
            price: 54999,
            specs: {
                cores: '24 (8P + 16E)',
                baseSpeed: '3.0 GHz',
                boostSpeed: '5.8 GHz',
                cache: '36MB',
                tdp: '125W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i9-13900',
            name: 'Intel Core i9-13900',
            price: 49999,
            specs: {
                cores: '24 (8P + 16E)',
                baseSpeed: '2.0 GHz',
                boostSpeed: '5.6 GHz',
                cache: '36MB',
                tdp: '65W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i7-13700K',
            name: 'Intel Core i7-13700K',
            price: 39999,
            specs: {
                cores: '16 (8P + 8E)',
                baseSpeed: '3.4 GHz',
                boostSpeed: '5.4 GHz',
                cache: '30MB',
                tdp: '125W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i7-13700',
            name: 'Intel Core i7-13700',
            price: 34999,
            specs: {
                cores: '16 (8P + 8E)',
                baseSpeed: '2.1 GHz',
                boostSpeed: '5.2 GHz',
                cache: '30MB',
                tdp: '65W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i5-13600K',
            name: 'Intel Core i5-13600K',
            price: 29999,
            specs: {
                cores: '14 (6P + 8E)',
                baseSpeed: '3.5 GHz',
                boostSpeed: '5.1 GHz',
                cache: '24MB',
                tdp: '125W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i5-13500',
            name: 'Intel Core i5-13500',
            price: 24999,
            specs: {
                cores: '14 (6P + 8E)',
                baseSpeed: '2.5 GHz',
                boostSpeed: '4.8 GHz',
                cache: '24MB',
                tdp: '65W'
            },
            socket: 'LGA 1700'
        },
        {
            id: 'i5-13400F',
            name: 'Intel Core i5-13400F',
            price: 19999,
            specs: {
                cores: '10 (6P + 4E)',
                baseSpeed: '2.5 GHz',
                boostSpeed: '4.6 GHz',
                cache: '20MB',
                tdp: '65W'
            },
            socket: 'LGA 1700'
        },

        // AMD Ryzen 7000 Series
        {
            id: 'r9-7950X3D',
            name: 'AMD Ryzen 9 7950X3D',
            price: 69999,
            specs: {
                cores: '16',
                baseSpeed: '4.2 GHz',
                boostSpeed: '5.7 GHz',
                cache: '144MB',
                tdp: '120W'
            },
            socket: 'AM5'
        },
        {
            id: 'r9-7950X',
            name: 'AMD Ryzen 9 7950X',
            price: 59999,
            specs: {
                cores: '16',
                baseSpeed: '4.5 GHz',
                boostSpeed: '5.7 GHz',
                cache: '80MB',
                tdp: '170W'
            },
            socket: 'AM5'
        },
        {
            id: 'r9-7900X3D',
            name: 'AMD Ryzen 9 7900X3D',
            price: 54999,
            specs: {
                cores: '12',
                baseSpeed: '4.4 GHz',
                boostSpeed: '5.6 GHz',
                cache: '140MB',
                tdp: '120W'
            },
            socket: 'AM5'
        },
        {
            id: 'r9-7900X',
            name: 'AMD Ryzen 9 7900X',
            price: 49999,
            specs: {
                cores: '12',
                baseSpeed: '4.7 GHz',
                boostSpeed: '5.6 GHz',
                cache: '76MB',
                tdp: '170W'
            },
            socket: 'AM5'
        },
        {
            id: 'r7-7800X3D',
            name: 'AMD Ryzen 7 7800X3D',
            price: 44999,
            specs: {
                cores: '8',
                baseSpeed: '4.2 GHz',
                boostSpeed: '5.0 GHz',
                cache: '104MB',
                tdp: '120W'
            },
            socket: 'AM5'
        },
        {
            id: 'r7-7700X',
            name: 'AMD Ryzen 7 7700X',
            price: 39999,
            specs: {
                cores: '8',
                baseSpeed: '4.5 GHz',
                boostSpeed: '5.4 GHz',
                cache: '40MB',
                tdp: '105W'
            },
            socket: 'AM5'
        },
        {
            id: 'r5-7600X',
            name: 'AMD Ryzen 5 7600X',
            price: 29999,
            specs: {
                cores: '6',
                baseSpeed: '4.7 GHz',
                boostSpeed: '5.3 GHz',
                cache: '38MB',
                tdp: '105W'
            },
            socket: 'AM5'
        },
        {
            id: 'r5-7600',
            name: 'AMD Ryzen 5 7600',
            price: 24999,
            specs: {
                cores: '6',
                baseSpeed: '3.8 GHz',
                boostSpeed: '5.1 GHz',
                cache: '38MB',
                tdp: '65W'
            },
            socket: 'AM5'
        },

        // AMD Ryzen 5000 Series (AM4)
        {
            id: 'r9-5950X',
            name: 'AMD Ryzen 9 5950X',
            price: 44999,
            specs: {
                cores: '16',
                baseSpeed: '3.4 GHz',
                boostSpeed: '4.9 GHz',
                cache: '72MB',
                tdp: '105W'
            },
            socket: 'AM4'
        },
        {
            id: 'r9-5900X',
            name: 'AMD Ryzen 9 5900X',
            price: 39999,
            specs: {
                cores: '12',
                baseSpeed: '3.7 GHz',
                boostSpeed: '4.8 GHz',
                cache: '70MB',
                tdp: '105W'
            },
            socket: 'AM4'
        },
        {
            id: 'r7-5800X3D',
            name: 'AMD Ryzen 7 5800X3D',
            price: 34999,
            specs: {
                cores: '8',
                baseSpeed: '3.4 GHz',
                boostSpeed: '4.5 GHz',
                cache: '100MB',
                tdp: '105W'
            },
            socket: 'AM4'
        },
        {
            id: 'r7-5800X',
            name: 'AMD Ryzen 7 5800X',
            price: 29999,
            specs: {
                cores: '8',
                baseSpeed: '3.8 GHz',
                boostSpeed: '4.7 GHz',
                cache: '36MB',
                tdp: '105W'
            },
            socket: 'AM4'
        },
        {
            id: 'r5-5600X',
            name: 'AMD Ryzen 5 5600X',
            price: 19999,
            specs: {
                cores: '6',
                baseSpeed: '3.7 GHz',
                boostSpeed: '4.6 GHz',
                cache: '35MB',
                tdp: '65W'
            },
            socket: 'AM4'
        },
        {
            id: 'r5-5600',
            name: 'AMD Ryzen 5 5600',
            price: 17999,
            specs: {
                cores: '6',
                baseSpeed: '3.5 GHz',
                boostSpeed: '4.4 GHz',
                cache: '35MB',
                tdp: '65W'
            },
            socket: 'AM4'
        }
    ],
    gpu: [
        // NVIDIA RTX 40 Series
        {
            id: 'rtx4090',
            name: 'NVIDIA GeForce RTX 4090',
            price: 171999,
            specs: {
                memory: '24GB GDDR6X',
                boost: '2.52 GHz',
                tdp: '450W',
                ports: 'HDMI 2.1, 3x DisplayPort 1.4a',
                rayTracing: 'Yes',
                dlss: 'DLSS 3'
            }
        },
        {
            id: 'rtx4080',
            name: 'NVIDIA GeForce RTX 4080',
            price: 129999,
            specs: {
                memory: '16GB GDDR6X',
                boost: '2.51 GHz',
                tdp: '320W',
                ports: 'HDMI 2.1, 3x DisplayPort 1.4a',
                rayTracing: 'Yes',
                dlss: 'DLSS 3'
            }
        },
        {
            id: 'rtx4070ti',
            name: 'NVIDIA GeForce RTX 4070 Ti',
            price: 89999,
            specs: {
                memory: '12GB GDDR6X',
                boost: '2.61 GHz',
                tdp: '285W',
                ports: 'HDMI 2.1, 3x DisplayPort 1.4a',
                rayTracing: 'Yes',
                dlss: 'DLSS 3'
            }
        },
        {
            id: 'rtx4070',
            name: 'NVIDIA GeForce RTX 4070',
            price: 69999,
            specs: {
                memory: '12GB GDDR6X',
                boost: '2.48 GHz',
                tdp: '200W',
                ports: 'HDMI 2.1, 3x DisplayPort 1.4a',
                rayTracing: 'Yes',
                dlss: 'DLSS 3'
            }
        },

        // AMD RX 7000 Series
        {
            id: 'rx7900xtx',
            name: 'AMD Radeon RX 7900 XTX',
            price: 124999,
            specs: {
                memory: '24GB GDDR6',
                boost: '2.5 GHz',
                tdp: '355W',
                ports: 'HDMI 2.1, 2x DisplayPort 2.1',
                rayTracing: 'Yes',
                fsr: 'FSR 3'
            }
        },
        {
            id: 'rx7900xt',
            name: 'AMD Radeon RX 7900 XT',
            price: 99999,
            specs: {
                memory: '20GB GDDR6',
                boost: '2.4 GHz',
                tdp: '315W',
                ports: 'HDMI 2.1, 2x DisplayPort 2.1',
                rayTracing: 'Yes',
                fsr: 'FSR 3'
            }
        },
        {
            id: 'rx7800xt',
            name: 'AMD Radeon RX 7800 XT',
            price: 69999,
            specs: {
                memory: '16GB GDDR6',
                boost: '2.43 GHz',
                tdp: '263W',
                ports: 'HDMI 2.1, 2x DisplayPort 2.1',
                rayTracing: 'Yes',
                fsr: 'FSR 3'
            }
        },
        {
            id: 'rx7700xt',
            name: 'AMD Radeon RX 7700 XT',
            price: 54999,
            specs: {
                memory: '12GB GDDR6',
                boost: '2.54 GHz',
                tdp: '245W',
                ports: 'HDMI 2.1, 2x DisplayPort 2.1',
                rayTracing: 'Yes',
                fsr: 'FSR 3'
            }
        }
    ],
    ram: [
        // DDR5 High-End
        {
            id: 'gskill-7600',
            name: 'G.SKILL Trident Z5 RGB 32GB DDR5-7600',
            price: 34999,
            specs: {
                capacity: '32GB (2x16GB)',
                speed: 'DDR5-7600',
                timing: 'CL36',
                voltage: '1.4V',
                rgb: true
            }
        },
        {
            id: 'corsair-6600',
            name: 'Corsair Dominator Platinum RGB 32GB DDR5-6600',
            price: 29999,
            specs: {
                capacity: '32GB (2x16GB)',
                speed: 'DDR5-6600',
                timing: 'CL32',
                voltage: '1.4V',
                rgb: true
            }
        },
        // DDR5 Mid-Range
        {
            id: 'crucial-5600',
            name: 'Crucial 32GB DDR5-5600',
            price: 19999,
            specs: {
                capacity: '32GB (2x16GB)',
                speed: 'DDR5-5600',
                timing: 'CL36',
                voltage: '1.25V',
                rgb: false
            }
        },
        // DDR4 High-End
        {
            id: 'gskill-4000',
            name: 'G.SKILL Trident Z Royal 32GB DDR4-4000',
            price: 24999,
            specs: {
                capacity: '32GB (2x16GB)',
                speed: 'DDR4-4000',
                timing: 'CL16',
                voltage: '1.4V',
                rgb: true
            }
        },
        // DDR4 Mid-Range
        {
            id: 'corsair-3600',
            name: 'Corsair Vengeance RGB Pro 32GB DDR4-3600',
            price: 16999,
            specs: {
                capacity: '32GB (2x16GB)',
                speed: 'DDR4-3600',
                timing: 'CL18',
                voltage: '1.35V',
                rgb: true
            }
        }
    ],
    storage: [
        // PCIe 5.0 NVMe SSDs
        { name: "Crucial T700 2TB", price: 39999, features: "PCIe 5.0 NVMe, 12400/11800 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Gigabyte AORUS Gen5 2TB", price: 37999, features: "PCIe 5.0 NVMe, 12400/11800 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 4.0 NVMe SSDs High-End
        { name: "Samsung 990 PRO 2TB", price: 29999, features: "PCIe 4.0 NVMe, 7450/6900 MB/s, MLC NAND, 2TB", type: "M.2" },
        { name: "WD Black SN850X 2TB", price: 27999, features: "PCIe 4.0 NVMe, 7300/6600 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Seagate FireCuda 530 2TB", price: 28999, features: "PCIe 4.0 NVMe, 7300/6900 MB/s, 3D TLC, 2TB", type: "M.2" },
        { name: "Corsair Force MP600 PRO 2TB", price: 26999, features: "PCIe 4.0 NVMe, 7100/6800 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 4.0 NVMe SSDs Mid-Range
        { name: "SK hynix Platinum P41 2TB", price: 24999, features: "PCIe 4.0 NVMe, 7000/6500 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "Crucial P5 Plus 2TB", price: 22999, features: "PCIe 4.0 NVMe, 6600/5000 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "MSI SPATIUM M470 2TB", price: 21999, features: "PCIe 4.0 NVMe, 5500/4500 MB/s, TLC NAND, 2TB", type: "M.2" },
        // PCIe 3.0 NVMe SSDs
        { name: "Samsung 970 EVO Plus 2TB", price: 19999, features: "PCIe 3.0 NVMe, 3500/3300 MB/s, TLC NAND, 2TB", type: "M.2" },
        { name: "WD Black SN750 2TB", price: 18999, features: "PCIe 3.0 NVMe, 3400/2900 MB/s, TLC NAND, 2TB", type: "M.2" },
        // SATA SSDs
        { name: "Samsung 870 EVO 2TB", price: 16999, features: "SATA III, 560/530 MB/s, TLC NAND, 2TB", type: "2.5\" SATA" },
        { name: "Crucial MX500 2TB", price: 15999, features: "SATA III, 560/510 MB/s, TLC NAND, 2TB", type: "2.5\" SATA" },
        // Hard Drives
        { name: "Seagate Barracuda 4TB", price: 8999, features: "5400 RPM, 256MB Cache, CMR", type: "3.5\" HDD" },
        { name: "WD Blue 4TB", price: 8499, features: "5400 RPM, 256MB Cache, CMR", type: "3.5\" HDD" }
    ],
    case: [
        // Premium
        {
            id: 'lian-li-o11-dynamic-evo',
            name: 'Lian Li O11 Dynamic EVO',
            price: 18999,
            specs: {
                type: 'Mid Tower',
                material: 'Aluminum & Glass',
                fans: '10x 120mm support',
                radiator: '360mm support',
                features: 'Tool-less design, Reversible'
            }
        },
        {
            id: 'phanteks-enthoo-719',
            name: 'Phanteks Enthoo 719',
            price: 24999,
            specs: {
                type: 'Full Tower',
                material: 'Steel & Glass',
                fans: '15x 120mm support',
                radiator: 'Dual 480mm support',
                features: 'Dual System Support'
            }
        },
        // Mid-Range
        {
            id: 'corsair-4000d-airflow',
            name: 'Corsair 4000D Airflow',
            price: 11999,
            specs: {
                type: 'Mid Tower',
                material: 'Steel & Glass',
                fans: '6x 120mm support',
                radiator: '360mm support',
                features: 'High Airflow Design'
            }
        }
    ],
    psu: [
        // Premium
        {
            id: 'corsair-rm1200x',
            name: 'Corsair RM1200x',
            price: 24999,
            specs: {
                wattage: '1200W',
                efficiency: '80+ Platinum',
                modular: 'Fully Modular',
                warranty: '10 Years',
                features: 'Zero RPM Mode'
            }
        },
        // High-End
        {
            id: 'seasonic-focus-1000w',
            name: 'Seasonic FOCUS GX-1000',
            price: 19999,
            specs: {
                wattage: '1000W',
                efficiency: '80+ Gold',
                modular: 'Fully Modular',
                warranty: '10 Years',
                features: 'Hybrid Fan Control'
            }
        },
        // Mid-Range
        {
            id: 'msi-mpg-a750gf',
            name: 'MSI MPG A750GF',
            price: 11999,
            specs: {
                wattage: '750W',
                efficiency: '80+ Gold',
                modular: 'Fully Modular',
                warranty: '10 Years',
                features: 'Flat Cables'
            }
        }
    ],
    cooling: [
        // Premium AIO
        {
            id: 'arctic-420',
            name: 'Arctic Liquid Freezer II 420',
            price: 21999,
            specs: {
                type: 'AIO Liquid Cooler',
                size: '420mm',
                fans: '3x 140mm Arctic P14',
                rgb: false,
                features: 'VRM Cooling Fan'
            }
        },
        {
            id: 'nzxt-z73',
            name: 'NZXT Kraken Z73 RGB',
            price: 29999,
            specs: {
                type: 'AIO Liquid Cooler',
                size: '360mm',
                fans: '3x 120mm RGB',
                rgb: true,
                features: 'LCD Display'
            }
        },
        // Air Cooling
        {
            id: 'noctua-nh-d15',
            name: 'Noctua NH-D15 chromax.black',
            price: 11999,
            specs: {
                type: 'Air Cooler',
                size: 'Dual Tower',
                fans: '2x 140mm NF-A15',
                rgb: false,
                features: 'Best-in-class Performance'
            }
        }
    ],
    peripherals: [
        // Gaming Mice
        {
            id: 'logitech-superlight',
            name: 'Logitech G Pro X Superlight',
            price: 13999,
            specs: {
                type: 'Gaming Mouse',
                sensor: 'HERO 25K',
                weight: '63g',
                wireless: true,
                features: 'Ultralight Design'
            }
        },
        {
            id: 'razer-viper-v2',
            name: 'Razer Viper V2 Pro',
            price: 14999,
            specs: {
                type: 'Gaming Mouse',
                sensor: 'Focus Pro 30K',
                weight: '58g',
                wireless: true,
                features: 'Optical Switches'
            }
        },
        // Gaming Keyboards
        {
            id: 'wooting-60he',
            name: 'Wooting 60HE',
            price: 19999,
            specs: {
                type: 'Gaming Keyboard',
                size: '60%',
                switches: 'Lekker (Hall Effect)',
                features: 'Analog Input',
                rgb: true
            }
        },
        {
            id: 'ducky-one3',
            name: 'Ducky One 3 RGB TKL',
            price: 14999,
            specs: {
                type: 'Gaming Keyboard',
                size: 'TKL',
                switches: 'Cherry MX',
                features: 'Hot-swappable',
                rgb: true
            }
        },
        // Gaming Headsets
        {
            id: 'arctis-nova-pro',
            name: 'SteelSeries Arctis Nova Pro Wireless',
            price: 34999,
            specs: {
                type: 'Gaming Headset',
                wireless: true,
                features: 'Active Noise Cancelling',
                battery: '44 hours',
                connectivity: '2.4GHz & Bluetooth'
            }
        },
        {
            id: 'hyperx-cloud3',
            name: 'HyperX Cloud III',
            price: 11999,
            specs: {
                type: 'Gaming Headset',
                wireless: false,
                features: 'DTS Spatial Audio',
                drivers: '53mm',
                connectivity: 'USB & 3.5mm'
            }
        }
    ],
    motherboard: [
        {
            id: 'rog-maximus-z790',
            name: 'ASUS ROG Maximus Z790 Hero',
            price: 72999,
            specs: {
                socket: 'LGA 1700',
                chipset: 'Intel Z790',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '3x PCIe 5.0 x16'
            },
            features: 'PCIe 5.0, DDR5, WiFi 6E, 2.5G LAN, Thunderbolt 4'
        },
        {
            id: 'meg-x670e-ace',
            name: 'MSI MEG X670E ACE',
            price: 69999,
            specs: {
                socket: 'AM5',
                chipset: 'AMD X670E',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '2x PCIe 5.0 x16'
            },
            features: 'PCIe 5.0, DDR5, WiFi 6E, 10G LAN, M.2 Shield Frozr'
        },
        {
            id: 'aorus-z790-master',
            name: 'Gigabyte Z790 AORUS Master',
            price: 59999,
            specs: {
                socket: 'LGA 1700',
                chipset: 'Intel Z790',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '2x PCIe 5.0 x16'
            },
            features: 'PCIe 5.0, DDR5, WiFi 6E, 10G LAN, Direct 20+1+2 Power Phase'
        },
        {
            id: 'x670e-taichi',
            name: 'ASRock X670E Taichi',
            price: 54999,
            specs: {
                socket: 'AM5',
                chipset: 'AMD X670E',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '2x PCIe 5.0 x16'
            },
            features: 'PCIe 5.0, DDR5, WiFi 6E, 2.5G LAN, 24+2+1 Power Phase'
        },
        {
            id: 'b650-aorus-elite',
            name: 'Gigabyte B650 AORUS Elite AX',
            price: 29999,
            specs: {
                socket: 'AM5',
                chipset: 'AMD B650',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR5, WiFi 6E, 2.5G LAN, Q-Flash Plus'
        },
        {
            id: 'b760m-aorus-elite',
            name: 'Gigabyte B760M AORUS Elite',
            price: 24999,
            specs: {
                socket: 'LGA 1700',
                chipset: 'Intel B760',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR5, 2.5G LAN, 8+2+1 Power Phase'
        },
        {
            id: 'prime-b650m-a',
            name: 'ASUS Prime B650M-A WiFi',
            price: 22999,
            specs: {
                socket: 'AM5',
                chipset: 'AMD B650',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR5, WiFi 6, 2.5G LAN, BIOS Flashback'
        },
        {
            id: 'b760m-pro-rs',
            name: 'ASRock B760M Pro RS',
            price: 19999,
            specs: {
                socket: 'LGA 1700',
                chipset: 'Intel B760',
                ramType: 'DDR4',
                maxRam: '128GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR4, 2.5G LAN, 8+1+1 Power Phase'
        },
        {
            id: 'b650m-ds3h',
            name: 'Gigabyte B650M DS3H',
            price: 18999,
            specs: {
                socket: 'AM5',
                chipset: 'AMD B650',
                ramType: 'DDR5',
                maxRam: '128GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR5, 2.5G LAN, Q-Flash Plus'
        },
        {
            id: 'pro-h610m-e',
            name: 'MSI PRO H610M-E',
            price: 9999,
            specs: {
                socket: 'LGA 1700',
                chipset: 'Intel H610',
                ramType: 'DDR4',
                maxRam: '64GB',
                pciSlots: '1x PCIe 4.0 x16'
            },
            features: 'PCIe 4.0, DDR4, Gigabit LAN, EZ Debug LED'
        }
    ]
};

// Initialize EmailJS
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
})();

// Handle contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Show loading state
            const submitButton = contactForm.querySelector('.submit-button');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;
            
            // Send email using EmailJS
            emailjs.send('service_id', 'template_id', { // Replace with your service ID and template ID
                from_name: name,
                from_email: email,
                phone_number: phone,
                message: message,
                to_email: 'your-email@example.com' // Replace with your email
            })
            .then(function(response) {
                // Show success message
                alert('Thank you! Your message has been sent successfully.');
                contactForm.reset();
            })
            .catch(function(error) {
                // Show error message
                alert('Oops! Something went wrong. Please try again or contact us through WhatsApp.');
                console.error('EmailJS Error:', error);
            })
            .finally(function() {
                // Restore button state
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            });
        });
    }
});
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>