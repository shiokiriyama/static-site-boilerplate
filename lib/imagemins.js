const imagemin = require('imagemin-keep-folder');
const imageminMozjpeg = require('imagemin-mozjpeg');
const imageminPngquant = require('imagemin-pngquant');
const imageminGifsicle = require('imagemin-gifsicle');
const imageminSvgo = require('imagemin-svgo');

(async () => {
  const files = await imagemin(['src/**/*.{jpg,png,gif,svg}'], {
    plugins: [
      imageminMozjpeg({
        // arithmetic: false, // default(false)
        // dcScanOpt: 0, // default(none 0-2)
        // dct: 'int', // default('int')('int' or 'fast' or 'float')
        // fastCrush: false, // default(false)
        // maxMemory: 0, // default(none)(to use in kilobytes)
        // overshoot: true, // default(true)
        // progressive: true, // default(true)
        quality: 80 // (0-100)
        // quantBaseline: false // default(false)
        // quantTable: 0, // default(none)(0-5)
        // revert: false, // default(false)
        // sample: 'HxV', // default(none)('HxV' or '2x1')
        // smooth: 1, // default(none)(1-100)
        // targa: false, // default(false)(usually not needed)
        // trellis: true, // default(true)
        // trellisDC: true, // default(true)
        // tune: 'hvs-psnr' // default('hvs-psnr')('psnr' or 'hvs-psnr' or 'ssim' or 'ms-ssim')
      }),
      imageminPngquant({
        // dithering: 1, // default(1)(number | boolean)(0-1)(none or full)
        // posterize: 1, // default(none)
        quality: [0.65, 0.8] // (0.0-1.0)
        // speed: 4, // default(4)(1-11)
        // strip: false, // default(false)
        // verbose: false // default(false)
      }),
      imageminGifsicle({
        // colors: 256, // default(none)(2-256)
        // interlaced: false, // default(false)
        optimizationLevel: 3 // default(1)(1-3)
      }),
      imageminSvgo({
        plugins: [
          {
            // addAttributesToSVGElement: true, // (disabled by default)
            addClassesToSVGElement: true, // (disabled by default)
            removeAttributesBySelector: true, // (disabled by default)
            removeAttrs: true, // (disabled by default)
            removeDimensions: true, // (disabled by default)
            removeElementsByAttr: true, // (disabled by default)
            removeOffCanvasPaths: true, // (disabled by default)
            removeRasterImages: true, // (disabled by default)
            removeScriptElement: true, // (disabled by default)
            removeStyleElement: true, // (disabled by default)
            removeViewBox: false,
            removeXMLNS: true, // (disabled by default)
            reusePaths: true, // (disabled by default)
            sortAttrs: true // (disabled by default)
          }
        ]
      })
    ],
    replaceOutputDir: (output) => {
      return output.replace(/src\//, 'dist/');
    }
  });
  console.log(files); // => [{data: <Buffer …>, path: '…'}, …]
  console.log('Images optimized');
})();
