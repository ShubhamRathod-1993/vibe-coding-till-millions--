import Particles from '@tsparticles/react';
export default function AnimatedBackground() {
    return (<div className="fixed inset-0 -z-10">
      <Particles id="tsparticles" options={{
            fullScreen: { enable: false, zIndex: -1 },
            particles: {
                number: { value: 80 },
                color: { value: ['#FF5733', '#33B5FF', '#9933FF'] },
                shape: { type: 'circle' },
                opacity: { value: 0.5 },
                size: { value: { min: 1, max: 3 } },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    outModes: 'out'
                }
            },
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onClick: {
                        enable: true,
                        mode: 'push'
                    }
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 },
                    push: { quantity: 4 }
                }
            },
            background: { color: 'transparent' }
        }}/>
    </div>);
}
