window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('webgl-canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');

    if (!gl) {
        console.error("WebGL is not supported by your browser!");
        alert("WebGL rendering context unavailable.");
        return;
    }

    console.log("WebGL rendering context successfully acquired.");
    
    // Resize canvas viewport dimensions dynamically
    function resizeCanvas() {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
});
