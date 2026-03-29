import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 小狗动画：0-120帧（0-4秒），从远处正面跑来
  // 小狗大小：从小到大
  const dogScale = interpolate(frame, [0, 120], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 小狗垂直位置：从远处（地平线）跑到近处（屏幕下方）
  const dogY = interpolate(frame, [0, 120], [-200, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 小狗跑步时的上下弹跳效果
  const dogBounce = frame < 120
    ? Math.sin(frame * 0.5) * (10 * dogScale) // 弹跳幅度随大小变化
    : 0;

  // 文字动画：120-150帧（4-5秒），在小狗头顶显示
  const textOpacity = interpolate(frame, [120, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 文字弹出效果
  const textScale = spring({
    frame: frame - 120,
    fps,
    config: {
      damping: 10,
      stiffness: 100,
    },
  });

  const textY = interpolate(frame, [120, 135], [20, -20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#87CEEB', // 天空蓝背景
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 草地 */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '30%',
          backgroundColor: '#90EE90',
        }}
      />

      {/* 小狗 */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, calc(-50% + ${dogY}px + ${dogBounce}px)) scale(${dogScale})`,
          fontSize: 200,
          transition: frame >= 120 ? 'transform 0.3s ease-out' : 'none',
        }}
      >
        🐕
      </div>

      {/* 文字 "hello!" */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, calc(-50% + ${dogY - 200}px + ${textY}px)) scale(${textScale})`,
            opacity: textOpacity,
            fontSize: 80,
            fontWeight: 'bold',
            color: '#FF6B6B',
            fontFamily: 'Arial, sans-serif',
            textShadow: '3px 3px 6px rgba(0,0,0,0.3)',
          }}
        >
          hello!
        </div>
      )}
    </div>
  );
};
