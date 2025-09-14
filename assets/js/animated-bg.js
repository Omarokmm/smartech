/**
 * SmartTech Enhanced Network Background JavaScript
 * Advanced SVG-based network visualization with improved animations and clearer colors
 */

document.addEventListener('DOMContentLoaded', function() {
  const networkContainer = document.getElementById('networkContainer');
  if (!networkContainer) return;
  
  // Technology icons for floating elements
  const techIcons = [
    'bi-wifi', 'bi-router', 'bi-server', 'bi-cloud', 'bi-shield-check', 
    'bi-cpu', 'bi-memory', 'bi-hdd-network', 'bi-diagram-3', 'bi-ethernet',
    'bi-broadcast', 'bi-antenna', 'bi-signal', 'bi-bluetooth', 'bi-usb-c',
    'bi-database', 'bi-gear', 'bi-lock', 'bi-key', 'bi-fingerprint',
    'bi-graph-up', 'bi-activity', 'bi-pulse', 'bi-lightning', 'bi-zap',
    'bi-hdd-stack', 'bi-terminal', 'bi-code-slash', 'bi-bug', 'bi-tools'
  ];
  
  // Color variables for consistency
  const colors = {
    primaryGreen: '#28a745',
    secondaryGreen: '#218838',
    lightGreen: '#2ecc71',
    accentGreen: '#1e7e34',
    coreNode: '#ff6b6b',
    edgeNode: '#4ecdc4',
    dataPacket: '#ffd93d'
  };
  
  // Create SVG network visualization
  function createSVGNetwork() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'network-svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    
    // Define gradients
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Connection gradient
    const connectionGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    connectionGradient.setAttribute('id', 'connectionGradient');
    connectionGradient.setAttribute('x1', '0%');
    connectionGradient.setAttribute('y1', '0%');
    connectionGradient.setAttribute('x2', '100%');
    connectionGradient.setAttribute('y2', '0%');
    
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', `rgba(46, 204, 113, 0.3)`);
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '50%');
    stop2.setAttribute('stop-color', `rgba(46, 204, 113, 0.8)`);
    const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop3.setAttribute('offset', '100%');
    stop3.setAttribute('stop-color', `rgba(46, 204, 113, 0.3)`);
    
    connectionGradient.appendChild(stop1);
    connectionGradient.appendChild(stop2);
    connectionGradient.appendChild(stop3);
    
    // Active gradient
    const activeGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    activeGradient.setAttribute('id', 'activeGradient');
    activeGradient.setAttribute('x1', '0%');
    activeGradient.setAttribute('y1', '0%');
    activeGradient.setAttribute('x2', '100%');
    activeGradient.setAttribute('y2', '0%');
    
    const activeStop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    activeStop1.setAttribute('offset', '0%');
    activeStop1.setAttribute('stop-color', 'rgba(255, 107, 107, 0.4)');
    const activeStop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    activeStop2.setAttribute('offset', '50%');
    activeStop2.setAttribute('stop-color', 'rgba(255, 107, 107, 1)');
    const activeStop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    activeStop3.setAttribute('offset', '100%');
    activeStop3.setAttribute('stop-color', 'rgba(255, 107, 107, 0.4)');
    
    activeGradient.appendChild(activeStop1);
    activeGradient.appendChild(activeStop2);
    activeGradient.appendChild(activeStop3);
    
    defs.appendChild(connectionGradient);
    defs.appendChild(activeGradient);
    svg.appendChild(defs);
    
    // Create network nodes (increased count)
    const nodes = createNetworkNodes();
    nodes.forEach(node => svg.appendChild(node));
    
    // Create network connections (increased count)
    const connections = createNetworkConnections(nodes);
    connections.forEach(connection => svg.appendChild(connection));
    
    // Create data packets (increased count)
    const packets = createDataPackets();
    packets.forEach(packet => svg.appendChild(packet));
    
    // Create signal waves
    const waves = createSignalWaves();
    waves.forEach(wave => svg.appendChild(wave));
    
    networkContainer.appendChild(svg);
  }
  
  // Create network nodes (increased count for more dynamic effect)
  function createNetworkNodes() {
    const nodes = [];
    const nodeCount = 35; // Increased from 25 to 35
    
    for (let i = 0; i < nodeCount; i++) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const x = Math.random() * 90 + 5;
      const y = Math.random() * 90 + 5;
      
      node.setAttribute('cx', x);
      node.setAttribute('cy', y);
      node.setAttribute('r', Math.random() * 1.5 + 1);
      node.setAttribute('class', 'network-node');
      
      // Add different node types
      if (i < 6) {
        node.setAttribute('class', 'network-node core');
        node.setAttribute('r', Math.random() * 1.2 + 1.8);
      } else if (i < 18) {
        node.setAttribute('class', 'network-node edge');
        node.setAttribute('r', Math.random() * 0.8 + 0.6);
      }
      
      // Add staggered animation delay for more dynamic effect
      node.style.animationDelay = Math.random() * 4 + 's';
      
      nodes.push(node);
    }
    
    return nodes;
  }
  
  // Create network connections (increased count for more connections)
  function createNetworkConnections(nodes) {
    const connections = [];
    const connectionCount = 40; // Increased from 20 to 40
    
    for (let i = 0; i < connectionCount; i++) {
      const connection = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      
      // Randomly select two nodes
      const node1 = nodes[Math.floor(Math.random() * nodes.length)];
      const node2 = nodes[Math.floor(Math.random() * nodes.length)];
      
      if (node1 !== node2) {
        connection.setAttribute('x1', node1.getAttribute('cx'));
        connection.setAttribute('y1', node1.getAttribute('cy'));
        connection.setAttribute('x2', node2.getAttribute('cx'));
        connection.setAttribute('y2', node2.getAttribute('cy'));
        connection.setAttribute('class', 'network-connection');
        
        // Make some connections active
        if (Math.random() > 0.75) {
          connection.setAttribute('class', 'network-connection active');
        }
        
        // Add staggered animation delay
        connection.style.animationDelay = Math.random() * 6 + 's';
        
        connections.push(connection);
      }
    }
    
    return connections;
  }
  
  // Create data packets (increased count for more activity)
  function createDataPackets() {
    const packets = [];
    const packetCount = 60; // Increased from 30 to 60
    
    for (let i = 0; i < packetCount; i++) {
      const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      packet.setAttribute('cx', x);
      packet.setAttribute('cy', y);
      packet.setAttribute('r', Math.random() * 0.6 + 0.4);
      packet.setAttribute('class', 'data-packet');
      
      // Add staggered animation delay
      packet.style.animationDelay = Math.random() * 4 + 's';
      
      packets.push(packet);
    }
    
    return packets;
  }
  
  // Create signal waves
  function createSignalWaves() {
    const waves = [];
    const waveCount = 12; // Increased from 8 to 12
    
    for (let i = 0; i < waveCount; i++) {
      const wave = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const radius = Math.random() * 12 + 6; // Slightly larger waves
      
      wave.setAttribute('cx', x);
      wave.setAttribute('cy', y);
      wave.setAttribute('r', radius);
      wave.setAttribute('class', 'signal-wave');
      
      // Add staggered animation delay
      wave.style.animationDelay = Math.random() * 8 + 's';
      
      waves.push(wave);
    }
    
    return waves;
  }
  
  // Create floating technology icons (increased count)
  function createFloatingTechIcons() {
    for (let i = 0; i < 30; i++) { // Increased from 20 to 30
      const icon = document.createElement('i');
      const iconClass = techIcons[Math.floor(Math.random() * techIcons.length)];
      icon.className = 'floating-tech bi ' + iconClass;
      
      // Add different types
      if (i < 10) {
        icon.classList.add('primary');
      } else if (i < 20) {
        icon.classList.add('secondary');
      }
      
      icon.style.left = Math.random() * 100 + '%';
      icon.style.top = Math.random() * 100 + '%';
      icon.style.animationDelay = Math.random() * 8 + 's';
      icon.style.animationDuration = (Math.random() * 4 + 6) + 's';
      
      networkContainer.appendChild(icon);
    }
  }
  
  // Create data flow particles (increased count)
  function createDataFlowParticles() {
    for (let i = 0; i < 50; i++) { // Increased from 40 to 50
      const particle = document.createElement('div');
      particle.className = 'data-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 5 + 's';
      particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
      
      networkContainer.appendChild(particle);
    }
  }
  
  // Create circuit board pattern
  function createCircuitPattern() {
    const circuit = document.createElement('div');
    circuit.className = 'circuit-pattern';
    networkContainer.appendChild(circuit);
  }
  
  // Create holographic grid
  function createHolographicGrid() {
    const grid = document.createElement('div');
    grid.className = 'holographic-grid';
    networkContainer.appendChild(grid);
  }
  
  // Initialize all animations
  createSVGNetwork();
  createFloatingTechIcons();
  createDataFlowParticles();
  createCircuitPattern();
  createHolographicGrid();
  
  // Add interactive mouse effects (improved)
  let mouseX = 0;
  let mouseY = 0;
  
  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    // Update floating icons based on mouse position (smoother movement)
    const floatingIcons = document.querySelectorAll('.floating-tech');
    floatingIcons.forEach((icon, index) => {
      const speed = (index % 4 + 1) * 0.25; // Slightly faster response
      const x = (mouseX - 0.5) * speed * 25;
      const y = (mouseY - 0.5) * speed * 25;
      
      icon.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    // Update data particles (smoother movement)
    const particles = document.querySelectorAll('.data-particle');
    particles.forEach((particle, index) => {
      const speed = (index % 5 + 1) * 0.15; // Slightly faster response
      const x = (mouseX - 0.5) * speed * 15;
      const y = (mouseY - 0.5) * speed * 15;
      
      particle.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
  
  // Add scroll-based parallax effect (improved)
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.4; // Slightly more pronounced
    
    const svg = document.querySelector('.network-svg');
    if (svg) {
      svg.style.transform = `translateY(${parallax}px)`;
    }
    
    const floatingIcons = document.querySelectorAll('.floating-tech');
    floatingIcons.forEach((icon, index) => {
      const speed = (index % 4 + 1) * 0.12; // Slightly more pronounced
      icon.style.transform += ` translateY(${parallax * speed}px)`;
    });
  });
  
  // Add resize handler for responsive behavior
  window.addEventListener('resize', function() {
    // Recreate SVG network on resize for better responsiveness
    const existingSvg = document.querySelector('.network-svg');
    if (existingSvg) {
      existingSvg.remove();
      createSVGNetwork();
    }
  });
  
  // Performance optimization: pause animations when tab is not visible
  document.addEventListener('visibilitychange', function() {
    const animatedElements = document.querySelectorAll('.animated-bg *');
    if (document.hidden) {
      animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
      });
    } else {
      animatedElements.forEach(el => {
        el.style.animationPlayState = 'running';
      });
    }
  });
  
  // Auto-regenerate network every 45 seconds for dynamic effect
  setInterval(function() {
    const existingSvg = document.querySelector('.network-svg');
    if (existingSvg) {
      existingSvg.remove();
      createSVGNetwork();
    }
  }, 45000);
  
  // Click to regenerate network
  networkContainer.addEventListener('click', function() {
    const existingSvg = document.querySelector('.network-svg');
    if (existingSvg) {
      existingSvg.remove();
      createSVGNetwork();
    }
  });
  
  console.log('SmartTech Enhanced Network Background loaded successfully');
});