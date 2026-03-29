import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#0b1727',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <h1
          style={{
            fontSize: 100,
            color: 'white',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
          }}
        >
          Welcome to Remotion
        </h1>
        <p
          style={{
            fontSize: 40,
            color: '#888',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            marginTop: 20,
          }}
        >
          Frame: {frame} | Time: {(frame / fps).toFixed(2)}s
        </p>
      </div>
    </div>
  );
};
