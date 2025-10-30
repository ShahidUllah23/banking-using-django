import React from "react";
import AnimatedCounter from "@/components/AnimatedCounter";
import DoughnutChart from "@/components/DoughnutChart";

type TotalBalanceBoxProps = {
  accounts?: any[];
  totalBanks: number;
  totalCurrentBalance: number;
};

const TotalBalanceBox = ({
  accounts = [],
  totalBanks,
  totalCurrentBalance,
}: TotalBalanceBoxProps) => {
  return (
    <section className="total-balance flex items-center justify-start gap-6 md:gap-10 text-left">
      {/* ✅ Smaller Doughnut Chart */}
      <div className="flex-shrink-0 w-[140px] h-[140px]">
        <DoughnutChart
          labels={["UBL", "HBL", "Meezan"]}
          dataValues={[45, 35, 20]}
          colors={["#0179FE", "#4893FF", "#A5D8FF"]}
        />
      </div>

      {/* ✅ Balance Info beside chart */}
      <div className="flex flex-col justify-center gap-3">
        <h2 className="header-2">
          Bank Accounts:{" "}
          <span className="text-bankGradient font-semibold">{totalBanks}</span>
        </h2>

        <div className="flex flex-col justify-center gap-1">
          <p className="total-balance-label">Total Current Balance</p>
          <p className="total-balance-amount flex items-center gap-2">
            <AnimatedCounter value={totalCurrentBalance} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default TotalBalanceBox;
