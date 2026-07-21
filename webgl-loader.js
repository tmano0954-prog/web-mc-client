// webgl-loader.js - Handles canvas graphics initialization and loading sequence

class WebGLLoader {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.gl = this.canvas.getContext('webgl2') || this.canvas.getContext('webgl');
        
        if (!this.gl) {
            alert("WebGL is not supported on this browser or device.");
            return;
        }

        this.initCanvasSize();
        this.bindEvents();
    }

    initCanvasSize() {
        // Match canvas resolution to screen size dynamically
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    bindEvents() {
        // Keep canvas scaled correctly if the window changes size
        window.addEventListener('resize', () => {
            this.initCanvasSize();
        });
    }

    // Renders a simple retro loading screen clear color while assets load
    showLoadingScreen() {
        const gl = this.gl;
        gl.clearColor(0.1, 0.1, 0.1, 1.0); // Dark gray retro background
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        
        console.log("WebGL viewport initialized and cleared.");
    }
}

// Automatically initialize when the script loads
window.addEventListener('DOMContentLoaded', () => {
    window.mcLoader = new WebGLLoader('webgl-canvas');
    window.mcLoader.showLoadingScreen();
});
