import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { CANCELLATION_ROWS, PAYMENT_METHODS } from '../data/siteData';

export default function Policies() {
  return (
    <section id="policies" className="bg-light-surface-container-low py-section-md">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-gutter-xl px-4 sm:px-gutter-lg lg:grid-cols-12">
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          <Reveal className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Payments &amp; Cancellation
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Book with complete peace of mind. We accept flexible payment methods and protect your
              trip with clear, fair rules.
            </p>
          </Reveal>

          <StaggerGroup
            as="ul"
            className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface"
          >
            {PAYMENT_METHODS.map((method) => (
              <StaggerItem
                key={method.text}
                as="li"
                className="flex items-center gap-gutter-sm"
              >
                <Icon
                  name={method.icon}
                  size={20}
                  className={
                    method.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary'
                  }
                />
                <span>{method.text}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1} className="pt-gutter-sm">
            <MotionButton quote={{ deposit: '25' }} variant="orange">
              Lock my spot with 25% down
            </MotionButton>
          </Reveal>
        </div>

        <Reveal
          x={24}
          y={0}
          className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface shadow-sm lg:col-span-7"
        >
          <div className="border-b border-light-outline-variant p-gutter-lg">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Cancellation &amp; Refund Policy
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container">
                  <th className="p-gutter-md font-label text-label-md text-light-on-surface">
                    Notice Window
                  </th>
                  <th className="p-gutter-md font-label text-label-md text-light-on-surface">
                    Refund
                  </th>
                  <th className="p-gutter-md font-label text-label-md text-light-on-surface">
                    Date Change
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-sm text-light-on-surface-variant">
                {CANCELLATION_ROWS.map((row) => (
                  <tr
                    key={row.window}
                    className="transition-colors duration-state-change hover:bg-light-surface-container-low"
                  >
                    <td className="p-gutter-md font-medium text-light-on-surface">{row.window}</td>
                    <td className="p-gutter-md tabular-nums">{row.refund}</td>
                    <td className="p-gutter-md">{row.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
