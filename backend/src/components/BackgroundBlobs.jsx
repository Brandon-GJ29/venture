import React from 'react';

const blobs = [
  {
    color: '#d2bbff',
    style: {
      width: 700,
      height: 700,
      top: '-15%',
      left: '-10%',
      animation: 'blobFloat1 18s ease-in-out infinite',
      opacity: 0.55,
    },
  },
  {
    color: '#eaddff',
    style: {
      width: 550,
      height: 550,
      top: '30%',
      right: '-12%',
      animation: 'blobFloat2 22s ease-in-out infinite',
      opacity: 0.45,
    },
  },
  {
    color: '#ffdcc6',
    style: {
      width: 480,
      height: 480,
      bottom: '-10%',
      left: '20%',
      animation: 'blobFloat3 16s ease-in-out infinite',
      opacity: 0.35,
    },
  },
  {
    color: '#d2bbff',
    style: {
      width: 380,
      height: 380,
      top: '55%',
      left: '5%',
      animation: 'blobFloat4 20s ease-in-out infinite',
      opacity: 0.3,
    },
  },
];

export default function BackgroundBlobs() {
  return (
    <>
      {blobs.map((blob, i) => (
        <div
          key={i}
          style={{
            position: 'fixed',
            borderRadius: '50%',
            filter: 'blur(100px)',
            background: blob.color,
            pointerEvents: 'none',
            zIndex: 0,
            mixBlendMode: 'multiply',
            ...blob.style,
          }}
        />
      ))}
    </>
  );
}
