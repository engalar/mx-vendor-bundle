import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  define: {
    // 关键在于这里：Vite 会在打包时，将代码中所有的 'process.env.NODE_ENV'
    // 文本替换为 '"production"' 这个字符串。
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    // 开启库模式
    lib: {
      // 指定入口文件
      entry: path.resolve(__dirname, 'src/main.js'),

      // UMD 格式下，暴露的全局变量名
      // 这将导致 window.__tmp = ... 的效果
      name: '__tmp',

      // 要构建的格式，这里我们只需要 umd
      formats: ['umd'],

      // 构建后输出的文件名
      // (format) => `vendor-bundle.${format}.js` 会生成 vendor-bundle.umd.js
      fileName: (format) => `vendor-bundle.${format}.js`,
    },
    // 为了方便调试，可以开启 sourcemap
    sourcemap: true,
    // 建议开启 minify，减小文件体积
    minify: true,
  },
});