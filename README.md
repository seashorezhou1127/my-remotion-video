# My Remotion Video

A video project created with [Remotion](https://www.remotion.dev/).

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Development

Start the Remotion Studio (development server with preview):

```bash
npm start
```

This will open the Remotion Studio in your browser at `http://localhost:3000`.

### Build

Render the video to MP4:

```bash
npm run build
```

The output video will be saved to `out/video.mp4`.

## 📁 Project Structure

```
my-remotion-video/
├── src/
│   ├── Root.tsx        # Composition registry
│   ├── MyVideo.tsx     # Main video component
│   └── index.ts        # Entry point
├── remotion.config.ts  # Remotion configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies and scripts
```

## 🎬 Compositions

- **MyVideo**: A simple animated text composition (5 seconds, 1920x1080, 30fps)

## 📚 Learn More

- [Remotion Documentation](https://www.remotion.dev/docs)
- [Remotion API Reference](https://www.remotion.dev/docs/api)
- [Remotion Templates](https://www.remotion.dev/templates)

## 🛠️ Tech Stack

- **Remotion** - Video generation framework
- **React** - UI library
- **TypeScript** - Type-safe JavaScript

## 📝 License

ISC
