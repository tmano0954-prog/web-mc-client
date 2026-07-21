// client.js - Handles the render loop and WebGL animations

window.addEventListener('DOMContentLoaded', () => {
    // Wait a brief moment for webgl-loader to initialize the canvas
    setTimeout(() => {
        if (!window.mcLoader || !window.mcLoader.gl) {
            console.error("WebGL context not found!");
            return;
        }

        const gl = window.mcLoader.gl;
        let hueTimer = 0;

        // Render loop function that runs frame-by-frame
        function renderLoop() {
            hueTimer += 0.01;
            
            // Create a slow, shifting retro color effect
            const red = Math.sin(hueTimer) * 0.1 + 0.1;
            const green = Math.cos(hueTimer * 0.7) * 0.1 + 0.1;
            const blue = 0.15; // Keeps it dark and moody

            gl.clearColor(red, green, blue, 1.0);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

            // Keep the loop going
            requestAnimationFrame(renderLoop);
        }

        // Start the animation loop
        renderLoop();
        console.log("Render loop started successfully.");
    }, 200);
});
