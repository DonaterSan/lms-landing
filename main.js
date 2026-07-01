$(document).ready(function () {

    // ========================
    // Navbar scroll effect
    // ========================
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // ========================
    // Counter animation
    // ========================
    var countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        $('.stat-number').each(function () {
            var $el = $(this);
            var target = parseInt($el.data('target'), 10);
            if (!target) return;

            $({ val: 0 }).animate({ val: target }, {
                duration: 1500,
                easing: 'swing',
                step: function () {
                    $el.text(Math.floor(this.val).toLocaleString('ru-RU'));
                },
                complete: function () {
                    $el.text(target.toLocaleString('ru-RU') + '+');
                }
            });
        });
    }

    // Trigger counters when stats section is in viewport
    $(window).on('scroll', function () {
        var $stats = $('.stat-number').first();
        if ($stats.length === 0) return;

        var top = $stats.offset().top;
        var windowBottom = $(window).scrollTop() + $(window).height();

        if (windowBottom > top + 50) {
            animateCounters();
        }
    });

    // ========================
    // Fade-in on scroll
    // ========================
    // Add fade-in class to sections
    $('section:not(.hero):not(.page-header)').addClass('fade-in');

    function checkFadeIn() {
        $('.fade-in').each(function () {
            var top = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > top + 80) {
                $(this).addClass('visible');
            }
        });
    }

    $(window).on('scroll', checkFadeIn);
    checkFadeIn(); // Initial check

    // ========================
    // Course filtering
    // ========================
    function filterCourses() {
        var search = ($('#searchInput').val() || '').toLowerCase();
        var category = $('#categoryFilter').val();
        var level = $('#levelFilter').val();
        var visible = 0;

        $('.course-item').each(function () {
            var $item = $(this);
            var title = $item.find('.card-title').text().toLowerCase();
            var desc = $item.find('.card-text').text().toLowerCase();
            var itemCategory = $item.data('category');
            var itemLevel = $item.data('level');

            var matchSearch = !search || title.indexOf(search) !== -1 || desc.indexOf(search) !== -1;
            var matchCategory = category === 'all' || itemCategory === category;
            var matchLevel = level === 'all' || itemLevel === level;

            if (matchSearch && matchCategory && matchLevel) {
                $item.fadeIn(300);
                visible++;
            } else {
                $item.fadeOut(200);
            }
        });

        $('#courseCount').text(visible + ' ' + pluralize(visible, 'курс', 'курса', 'курсов'));
        $('#noResults').toggleClass('d-none', visible > 0);
    }

    function pluralize(n, one, few, many) {
        var mod10 = n % 10;
        var mod100 = n % 100;
        if (mod100 >= 11 && mod100 <= 19) return many;
        if (mod10 === 1) return one;
        if (mod10 >= 2 && mod10 <= 4) return few;
        return many;
    }

    $('#searchInput').on('input', filterCourses);
    $('#categoryFilter, #levelFilter').on('change', filterCourses);

    // ========================
    // Contact form validation
    // ========================
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        var $form = $(this);

        if (!this.checkValidity()) {
            e.stopPropagation();
            $form.addClass('was-validated');
            return;
        }

        // Simulate submit
        var $btn = $form.find('button[type="submit"]');
        $btn.prop('disabled', true).html(
            '<span class="spinner-border spinner-border-sm me-2"></span>Отправка...'
        );

        setTimeout(function () {
            $form.addClass('d-none');
            $('#successMsg').removeClass('d-none');
        }, 1200);
    });

    // ========================
    // Phone input mask (simple)
    // ========================
    $('#phone').on('input', function () {
        var val = $(this).val().replace(/\D/g, '');
        if (val.length === 0) {
            $(this).val('');
            return;
        }

        var formatted = '+7';
        if (val.length > 1) formatted += ' (' + val.substring(1, 4);
        if (val.length > 4) formatted += ') ' + val.substring(4, 7);
        if (val.length > 7) formatted += '-' + val.substring(7, 9);
        if (val.length > 9) formatted += '-' + val.substring(9, 11);

        $(this).val(formatted);
    });

    // ========================
    // Smooth scroll for anchors
    // ========================
    $('a[href^="#"]').on('click', function (e) {
        var target = $($(this).attr('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: target.offset().top - 70 }, 500);
        }
    });
});
