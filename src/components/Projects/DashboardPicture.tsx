const SAMPLE_BARS = [48, 62, 55, 74, 66, 82, 71, 100];

export default function DashboardPicture() {
  return (
    <div
      role="img"
      aria-label="Sales dashboard redrawn with sample data: a bar for each month and a question answered in plain English"
      className="flex h-full flex-col justify-between bg-[#e1eafc] p-4 text-sm dark:bg-[#0b1a38]"
    >
      <div className="rounded-lg bg-white px-4 py-3 dark:bg-[#16294f]">
        <div className="mb-3 flex justify-between gap-3">
          <b>Sales by month</b>
          <span className="text-[#475673] dark:text-[#b8c5dc]">Sample data</span>
        </div>
        <div className="flex h-14 items-end gap-3">
          {SAMPLE_BARS.map((height) => (
            <div
              key={height}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t-sm bg-[#7f9fe6] last:bg-[#14b8a6] dark:bg-[#4169b8] dark:last:bg-[#2fe3cf]"
            />
          ))}
        </div>
      </div>
      <p className="self-end rounded-lg bg-[#2fe3cf] px-3.5 py-2 font-semibold text-[#04121c]">
        Who hasn’t ordered since May?
      </p>
      <p className="self-start rounded-lg bg-white px-3.5 py-2 dark:bg-[#16294f]">
        Three of your accounts. Want the list?
      </p>
    </div>
  );
}
