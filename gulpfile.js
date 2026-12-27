var gulp = require("gulp");
const zip = require("gulp-zip").default;

function bundle() {
  return gulp
    .src([
      "**/*",
      "!node_modules/**",
      "!src/**",
      "!zip/**",
      "!bundled/**",
      "!.git/**",
      "!gulpfile.js",
      "!package.json",
      "!package-lock.json",
      "!webpack.config.js",
      "!babel.config.js",
      "!phpcs.xml.dist",
      "!bin/**",
      "!.gitignore",
      "!.eslintrc.js",
      "!README.md",
      "!readme.md",
      "!todo.txt",
      "!scripts/**"
    ], { encoding: false }) // gulp 5 reads files as UTF-8 by default, which corrupts images/fonts
    .pipe(gulp.dest("bundled/audio-player-block"));
}

exports.bundle = bundle;

exports.zip = () => {
  return (
    gulp
      .src(["bundled/**"], { encoding: false })
      .pipe(zip("audio-player-block.zip"))
      .pipe(gulp.dest("zip"))
  );
};
