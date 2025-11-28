// Heatmap Generator
let heatmapData = [];
let animationFrame = null;

function generateHeatmap() {
    const canvas = document.getElementById('heatmapCanvasElement');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Generate random heatmap data points
    heatmapData = [];
    const numPoints = 50 + Math.random() * 30;
    
    for (let i = 0; i < numPoints; i++) {
        heatmapData.push({
            x: Math.random() * width,
            y: Math.random() * height,
            intensity: Math.random()
        });
    }
    
    // Draw heatmap
    drawHeatmap(ctx, width, height);
    
    // Animate heatmap points
    animateHeatmap(ctx, width, height);
}

function drawHeatmap(ctx, width, height) {
    // Create gradient for heat effect
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 100);
    gradient.addColorStop(0, 'rgba(244, 67, 54, 0.8)'); // Attention red
    gradient.addColorStop(0.5, 'rgba(255, 152, 0, 0.5)'); // Marketing orange
    gradient.addColorStop(1, 'rgba(76, 175, 80, 0.2)'); // Data green
    
    // Draw each heat point
    heatmapData.forEach(point => {
        const radius = 60 + point.intensity * 40;
        const x = point.x;
        const y = point.y;
        
        // Create gradient for each point
        const pointGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        const alpha = 0.3 + point.intensity * 0.5;
        
        if (point.intensity > 0.7) {
            pointGradient.addColorStop(0, `rgba(244, 67, 54, ${alpha})`);
            pointGradient.addColorStop(0.5, `rgba(255, 152, 0, ${alpha * 0.7})`);
            pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
        } else if (point.intensity > 0.4) {
            pointGradient.addColorStop(0, `rgba(255, 152, 0, ${alpha})`);
            pointGradient.addColorStop(0.5, `rgba(76, 175, 80, ${alpha * 0.7})`);
            pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
        } else {
            pointGradient.addColorStop(0, `rgba(76, 175, 80, ${alpha})`);
            pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
        }
        
        ctx.fillStyle = pointGradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

function animateHeatmap(ctx, width, height) {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
    
    let time = 0;
    
    function animate() {
        time += 0.02;
        
        // Clear and redraw with slight variations
        ctx.clearRect(0, 0, width, height);
        
        // Redraw heatmap with subtle animation
        heatmapData.forEach((point, index) => {
            const radius = 60 + point.intensity * 40 + Math.sin(time + index) * 5;
            const x = point.x + Math.sin(time * 0.5 + index) * 2;
            const y = point.y + Math.cos(time * 0.5 + index) * 2;
            
            const pointGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
            const alpha = 0.3 + point.intensity * 0.5 + Math.sin(time + index) * 0.1;
            
            if (point.intensity > 0.7) {
                pointGradient.addColorStop(0, `rgba(244, 67, 54, ${alpha})`);
                pointGradient.addColorStop(0.5, `rgba(255, 152, 0, ${alpha * 0.7})`);
                pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
            } else if (point.intensity > 0.4) {
                pointGradient.addColorStop(0, `rgba(255, 152, 0, ${alpha})`);
                pointGradient.addColorStop(0.5, `rgba(76, 175, 80, ${alpha * 0.7})`);
                pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
            } else {
                pointGradient.addColorStop(0, `rgba(76, 175, 80, ${alpha})`);
                pointGradient.addColorStop(1, `rgba(76, 175, 80, 0)`);
            }
            
            ctx.fillStyle = pointGradient;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        });
        
        animationFrame = requestAnimationFrame(animate);
    }
    
    animate();
}

// Mock Landing Page Heatmap
function initMockPageHeatmap() {
    const mockPage = document.getElementById('mockPage');
    if (!mockPage) return;
    
    // Add click tracking to mock page elements
    const elements = mockPage.querySelectorAll('.mock-header, .mock-hero, .mock-feature, .mock-cta');
    
    elements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 20px rgba(255, 152, 0, 0.5)';
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'all 0.3s';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.transform = '';
        });
        
        element.addEventListener('click', function() {
            // Create heatmap effect on click
            const rect = this.getBoundingClientRect();
            const mockRect = mockPage.getBoundingClientRect();
            
            const heatPoint = document.createElement('div');
            heatPoint.className = 'heatmap-point';
            heatPoint.style.left = (rect.left - mockRect.left + rect.width / 2) + 'px';
            heatPoint.style.top = (rect.top - mockRect.top + rect.height / 2) + 'px';
            heatPoint.style.width = '20px';
            heatPoint.style.height = '20px';
            heatPoint.style.background = 'radial-gradient(circle, rgba(244, 67, 54, 0.8), transparent)';
            heatPoint.style.position = 'absolute';
            
            mockPage.style.position = 'relative';
            mockPage.appendChild(heatPoint);
            
            setTimeout(() => {
                heatPoint.remove();
            }, 2000);
        });
    });
}

// Animated Statistics
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = stat.getAttribute('data-target');
        const isNumber = !isNaN(target);
        const finalValue = isNumber ? parseInt(target) : target;
        
        if (isNumber) {
            let current = 0;
            const increment = finalValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalValue) {
                    stat.textContent = finalValue + '%';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + '%';
                }
            }, 30);
        } else {
            stat.textContent = finalValue;
        }
    });
}

// Conversion Optimization Tools
function optimizeConversion() {
    // Simulate conversion optimization analysis
    const insights = [
        {
            element: 'Hero Section',
            recommendation: 'Place primary CTA in the top-right corner for maximum visibility',
            impact: 'High',
            expectedIncrease: '25%'
        },
        {
            element: 'Feature Cards',
            recommendation: 'Reduce cognitive load by limiting to 3 key features',
            impact: 'Medium',
            expectedIncrease: '15%'
        },
        {
            element: 'Call to Action',
            recommendation: 'Use action-oriented language: "Start Optimizing Now"',
            impact: 'High',
            expectedIncrease: '30%'
        }
    ];
    
    console.log('Conversion Optimization Recommendations:', insights);
    return insights;
}

// Export Heatmap
function exportHeatmap() {
    const canvas = document.getElementById('heatmapCanvasElement');
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = 'heatmap-' + Date.now() + '.png';
    link.href = canvas.toDataURL();
    link.click();
}

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your interest! Our team will contact you soon.');
            this.reset();
        });
    }
    
    // Initialize on page load
    generateHeatmap();
    initMockPageHeatmap();
    animateStats();
    
    // Regenerate heatmap on window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            generateHeatmap();
        }, 250);
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

