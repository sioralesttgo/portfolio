
import Particles, { ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

const particlesInit = async (engine) => {
  await loadSlim(engine)
}

export default function Background() {
  const options = {
    background: {
      color: {
        value: '#05060f',
      },
    },

    fpsLimit: 60,

    interactivity: {
      events: {
        onClick: {
          enable: true,
          mode: 'push',
        },
        onHover: {
          enable: true,
          mode: 'repulse',
        },
        resize: {
          enable: true,
        },
      },
      modes: {
        push: {
          quantity: 4,
        },
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },

    particles: {
      color: {
        value: '#ffffff',
      },

      links: {
        enable: false,
      },

      move: {
        enable: true,
        direction: 'none',
        speed: 0.6,
        random: true,
        straight: false,
        outModes: {
          default: 'out',
        },
      },

      number: {
        density: {
          enable: true,
        },
        value: 90,
      },

      opacity: {
        value: {
          min: 0.2,
          max: 0.7,
        },
        animation: {
          enable: true,
          speed: 0.5,
          minimumValue: 0.2,
          sync: false,
        },
      },

      shape: {
        type: 'circle',
      },

      size: {
        value: {
          min: 1,
          max: 2.5,
        },
      },
    },

    detectRetina: true,
  }

  return (
    <ParticlesProvider init={particlesInit}>
      <Particles
        id="stars"
        className="fixed inset-0 z-0"
        options={options}
      />
    </ParticlesProvider>
  )
}
