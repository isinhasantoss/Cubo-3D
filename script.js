const cubeElement = document.getElementById('cube');
const spacing = 66; // 60px (cubo) + 6px (espaço). Perfeito para ficar próximo sem tocar.

function createRubiksCube() {
    for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
            for (let z = -1; z <= 1; z++) {
                const voxel = document.createElement('div');
                voxel.className = 'voxel';
                
                const posX = x * spacing;
                const posY = y * spacing;
                const posZ = z * spacing;
                
                voxel.style.transform = `translate3d(${posX}px, ${posY}px, ${posZ}px)`;
                
                const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
                faces.forEach(faceType => {
                    const face = document.createElement('div');
                    face.className = `face ${faceType}`;
                    voxel.appendChild(face);
                });
                
                cubeElement.appendChild(voxel);
            }
        }
    }
}

// Lógica de Rotação (Eixo Central)
let isDragging = false;
let rotX = -30;
let rotY = 45;
let lastX, lastY;

document.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastX;
    const deltaY = e.clientY - lastY;
    
    rotY += deltaX * 0.5;
    rotX -= deltaY * 0.5;
    
    cubeElement.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    
    lastX = e.clientX;
    lastY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

createRubiksCube();