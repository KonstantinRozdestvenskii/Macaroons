module.exports = function(grunt) {

    grunt.initConfig({
        // === LESS → CSS ===
        less: {
            compile: {
                files: {
                    'dist/css/style.css': 'src/styles/style.less'
                }
            }
        },
        cssmin: {
            options: {
                mergeIntoShorthands: false,
                roundingPrecision: -1
            },
            target: {
                files: {
                    'dist/css/style.min.css': ['dist/css/style.css']
                }
            }
        },

        // === Очистка промежуточных файлов ===
        clean: {
            css: ['dist/css/style.css', 'dist/css/style.css.map'],
            js: ['dist/js/bundle.js']
        },

        // === Копирование статики ===
        copy: {
            html: {
                expand: true,
                cwd: './',
                src: ['*.html'],
                dest: 'dist/'
            },
            images: {
                expand: true,
                cwd: 'src/images/',
                src: ['**/*'],
                dest: 'dist/images/'
            },
            fonts: {
                expand: true,
                cwd: 'src/fonts/',
                src: ['**/*'],
                dest: 'dist/fonts/'
            }
        },

        // === Сборка JS: concat → uglify ===
        concat: {
            options: { separator: ';' },
            dist: {
                src: [
                    'node_modules/jquery/dist/jquery.js',
                    'node_modules/inputmask/dist/jquery.inputmask.js',
                    'src/scripts/script.js'
                ],
                dest: 'dist/js/bundle.js'
            }
        },
        uglify: {
            options: { mangle: true, compress: true },
            dist: {
                files: {
                    'dist/js/bundle.min.js': ['dist/js/bundle.js']
                }
            }
        },

        // === Watch ===
        watch: {
            options: { livereload: true },
            css: {
                files: ['src/styles/*.less'],
                tasks: ['less', 'cssmin', 'clean:css']
            },
            js: {
                files: ['src/scripts/*.js'],
                tasks: ['concat', 'uglify', 'clean:js']
            },
            html: {
                files: ['*.html'],
                tasks: ['copy:html']
            }
        }
    });

    // Загрузка плагинов
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-cssmin');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-concat');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    // === Default task ===
    grunt.registerTask('default', [
        'less', 'cssmin', 'clean:css',    // Стили → dist/css/style.min.css
        'concat', 'uglify', 'clean:js',   // JS → dist/js/bundle.min.js
        'copy'                            // Статика (html, images, fonts)
    ]);
};