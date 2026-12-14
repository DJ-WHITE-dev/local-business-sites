// 404 — общая для обоих языков (Netlify отдаёт /404.html на любой несуществующий адрес)
import { html } from '../lib/html.mjs';
import { icon } from '../lib/icons.mjs';

export default {
  slug: '404',
  altSlug: 'index',
  noindex: true,
  crumb: { ru: 'Страница не найдена', et: 'Lehte ei leitud' },
  title: { ru: 'Страница не найдена — AutoPunkt', et: 'Lehte ei leitud — AutoPunkt' },
  description: {
    ru: 'Такой страницы нет. Перейдите на главную AutoPunkt или запишитесь онлайн.',
    et: 'Sellist lehte pole. Minge AutoPunkti avalehele või broneerige aeg veebis.',
  },
  render(ctx) {
    return html`<section class="nf page-hero--plain" style="position:relative;isolation:isolate">
  <div class="container">
    <p class="nf__code" aria-hidden="true">404</p>
    <h1 class="nf__title">Страница не найдена</h1>
    <p>Возможно, ссылка устарела. Вернитесь на главную или запишитесь онлайн.</p>
    <p lang="et">Lehte ei leitud. Minge avalehele või broneerige aeg veebis.</p>
    <div class="nf__actions">
      <a class="btn btn--primary" href="/">${icon('arrowLeft')}На главную</a>
      <a class="btn btn--ghost" href="/booking.html">Онлайн-запись</a>
      <a class="btn btn--ghost" href="/et/" lang="et">Eesti keeles</a>
    </div>
  </div>
</section>`;
  },
};
