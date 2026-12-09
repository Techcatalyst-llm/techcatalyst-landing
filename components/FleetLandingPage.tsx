'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Braces, GitPullRequest } from 'lucide-react';

import { MarketingFooter, MarketingHeader } from '@/components/MarketingChrome';
import ApplicationModal from '@/components/Modal/ApplicationModal';
import { Button } from '@/components/ds/Button';
import { SquareList } from '@/components/ds/Card';
import { trackCTAClick } from '@/lib/analytics';

const subscriptions = [
  {
    id: 'glm',
    name: 'GLM',
    icon: GitPullRequest,
    benefit: 'От задачи до рабочей правки',
    description:
      'Опишите изменение в ZCode, Claude Code или Cline. GLM поможет составить план, внести связанные правки и проверить результат в том же инструменте.',
    examples: [
      'Разбить новую функцию на шаги и определить, какие файлы придётся изменить.',
      'Сопоставить снимок экрана с макетом и предложить исправление вёрстки.',
      'Найти в документации библиотеки нужный метод и применить его в коде.',
    ],
    source: 'https://docs.z.ai/devpack/overview',
    sourceLabel: 'Возможности подписки GLM',
  },
  {
    id: 'qwen',
    name: 'Qwen',
    icon: Braces,
    benefit: 'От знакомства с кодом до тестов',
    description:
      'Откройте проект в Qwen Code и задавайте вопросы прямо в терминале. Qwen поможет разобраться в чужом коде, изменить его и подготовить тесты в стиле проекта.',
    examples: [
      'Проследить путь запроса от формы на сайте до записи в базу данных.',
      'Упростить старый модуль и проверить, сохранилось ли его поведение.',
      'Дополнить существующие тесты случаями, которые упустили при разработке.',
    ],
    source: 'https://qwenlm.github.io/qwen-code-docs/en/users/common-workflow/',
    sourceLabel: 'Примеры работы с Qwen Code',
  },
];

const partnerSteps = [
  ['Вы выбираете лицензии', 'Указываете, какие подписки нужны вашим заказчикам, на какой срок и для скольких пользователей.'],
  ['Мы согласуем права', 'До оплаты фиксируем в договоре, какие лицензии вы можете передавать дальше, кому, на какой срок и в каком объёме.'],
  ['Вы продаёте сублицензии', 'Заключаете со своим заказчиком сублицензионный договор и предоставляете ему право использования в согласованных пределах.'],
];

const enquiries = {
  team: {
    heading: 'Предложение по Fleet 5.3',
    subtitle: 'Укажите число разработчиков и желаемый срок подписки. Мы рассчитаем стоимость и уточним лимиты GLM и Qwen.',
    example: 'Нужны подписки для восьми разработчиков на три месяца. Работаем в терминале и редакторе кода.',
  },
  partner: {
    heading: 'Партнёрские условия Fleet 5.3',
    subtitle: 'Расскажите, какие лицензии вы хотите продавать заказчикам. Мы уточним объём прав и условия сублицензирования.',
    example: 'Планируем поставить заказчику десять лицензий на год по сублицензионному договору.',
  },
};

const wrap = 'mx-auto w-full max-w-[1180px] px-5 sm:px-7 lg:px-8';
const sectionTitle = 'text-balance text-[clamp(30px,4vw,44px)] font-semibold leading-[1.12] tracking-[-0.035em]';

export default function FleetLandingPage() {
  const [enquiry, setEnquiry] = useState<keyof typeof enquiries | null>(null);

  function openEnquiry(audience: keyof typeof enquiries) {
    trackCTAClick(`fleet_5_3_${audience}`);
    setEnquiry(audience);
  }

  return (
    <div className="bg-white text-heading">
      <MarketingHeader />
      <main>
        <section className="relative isolate overflow-hidden border-b border-line bg-glow-light">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-grid-light" />
          <div className={`${wrap} grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.14fr_.86fr] lg:gap-14 lg:py-20`}>
            <div>
              <Link href="/#products" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-blue">
                <ArrowLeft aria-hidden="true" size={15} /> Все продукты
              </Link>
              <h1 className="mt-8 text-[clamp(60px,7.4vw,96px)] font-bold leading-none tracking-[-0.065em]">
                Fleet <span className="text-blue">5.3</span>
              </h1>
              <p className="mt-5 max-w-[540px] text-balance text-[clamp(25px,3vw,37px)] font-semibold leading-[1.13] tracking-[-0.035em]">
                Подписки на <span className="whitespace-nowrap">GLM и Qwen</span> для разработчиков
              </p>
              <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-muted">
                Обе подписки входят в Fleet 5.3. Подключите свою команду или запросите лицензии с правом перепродажи заказчикам по сублицензионному договору.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => openEnquiry('team')}>Узнать стоимость <ArrowRight aria-hidden="true" size={16} /></Button>
                <Button href="#partners" variant="ghost">Условия перепродажи</Button>
              </div>
            </div>

            <nav aria-label="Подписки в составе Fleet 5.3" className="relative isolate overflow-hidden rounded-panel border border-navy-line bg-navy-900 px-5 py-6 text-white shadow-panel sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(84,104,255,.35),transparent_70%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark" />
              <p className="font-mono text-xs font-semibold uppercase tracking-kicker text-navy-text">В составе подписки</p>
              <div className="mt-5 grid gap-3">
                {subscriptions.map(({ id, name, icon: Icon, benefit }) => (
                  <a key={id} href={`#${id}`} className={`flex items-center gap-4 rounded-card border px-5 py-5 transition-transform hover:-translate-y-0.5 sm:py-6 ${id === 'glm' ? 'border-blue bg-blue text-white sm:mr-7' : 'border-line bg-white text-heading sm:ml-7'}`}>
                    <Icon aria-hidden="true" className="h-7 w-7 shrink-0 opacity-80" strokeWidth={1.5} />
                    <span className="min-w-0">
                      <span className="block text-[32px] font-semibold leading-none tracking-[-0.04em]">{name}</span>
                      <span className={`mt-2 block text-[13px] leading-snug ${id === 'glm' ? 'text-white' : 'text-muted'}`}>{benefit}</span>
                    </span>
                    <ArrowDownRight aria-hidden="true" size={18} className="ml-auto shrink-0 opacity-80" />
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </section>

        <section aria-labelledby="models-title" className="py-14 lg:py-20">
          <div className={wrap}>
            <h2 id="models-title" className={sectionTitle}>Как команда работает с GLM и Qwen</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {subscriptions.map(({ id, name, description, examples, source, sourceLabel }) => (
                <article key={id} id={id} className="flex scroll-mt-24 flex-col rounded-card border border-line bg-white p-6 shadow-card sm:p-8">
                  <h3 className="text-[32px] font-semibold leading-tight tracking-[-0.03em]">{name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{description}</p>
                  <SquareList items={examples} className="my-6 border-t border-line pt-5" />
                  <a href={source} className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-blue underline-offset-4 hover:underline">
                    {sourceLabel} <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </article>
              ))}
            </div>
            <dl className="mt-8 grid gap-6 border-t border-line pt-7 md:grid-cols-3 md:gap-8">
              <div>
                <dt className="font-semibold text-heading">Одна закупка</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">Обе подписки входят в предложение TechCatalyst. Договор, счёт и продление вы согласуете с одним поставщиком.</dd>
              </div>
              <div>
                <dt className="font-semibold text-heading">Бюджет на срок подписки</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">До заказа вы знаете цену и лимиты каждого плана. Это помогает сопоставить расходы с нагрузкой команды.</dd>
              </div>
              <div>
                <dt className="font-semibold text-heading">Работа в привычной среде</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">Разработчик обсуждает изменения прямо в проекте. Поддерживаемые инструменты для редактора и терминала уточняем при подборе подписки.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="partners" aria-labelledby="partners-title" className="scroll-mt-16 border-y border-line bg-soft py-14 lg:py-20">
          <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
            <div>
              <h2 id="partners-title" className={sectionTitle}>Как перепродавать лицензии своим заказчикам</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink">
                TechCatalyst перепродаёт лицензии на GLM и Qwen в составе Fleet 5.3. Вы можете продавать их своим заказчикам по сублицензионному договору, если письменное разрешение соответствующего правообладателя охватывает такую передачу.
              </p>
              <Button onClick={() => openEnquiry('partner')} className="mt-6">Обсудить перепродажу <ArrowRight aria-hidden="true" size={16} /></Button>
            </div>
            <ol className="divide-y divide-line rounded-card border border-line bg-white px-5 sm:px-7">
              {partnerSteps.map(([step, detail], index) => (
                <li key={step} className="flex gap-4 py-5 sm:py-6">
                  <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-tint font-mono text-sm font-semibold text-blue">{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{step}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 py-14 lg:py-20">
          <div className={wrap}>
            <div className="flex flex-col items-start gap-6 rounded-panel border border-blue-soft bg-blue-tint p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[650px]">
                <h2 id="contact-title" className="text-balance text-[clamp(26px,3.2vw,36px)] font-semibold leading-tight tracking-[-0.03em]">Сколько будет стоить подписка для вашей команды?</h2>
                <p className="mt-3 leading-relaxed text-muted">Назовите число пользователей и срок. В предложении укажем стоимость, лимиты каждой подписки, доступные инструменты и условия продления.</p>
              </div>
              <Button onClick={() => openEnquiry('team')}>Получить расчёт <ArrowRight aria-hidden="true" size={16} /></Button>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
      {enquiry && (
        <ApplicationModal
          isOpen
          onClose={() => setEnquiry(null)}
          source={`fleet_5_3_${enquiry}`}
          language="ru"
          variant="business"
          brief={enquiries[enquiry]}
        />
      )}
    </div>
  );
}
