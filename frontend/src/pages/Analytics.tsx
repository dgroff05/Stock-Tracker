
import SectorAllocation from "../components/SectorAllocation";

import { stocks } from "../data/mockData";



function Analytics() {




    return (
        <div className="analytics-page">

            {/* Sector Allocation */}
            <div className="sector-allocation">
                {/* Left: Sector Donut Chart */}
                <SectorAllocation
                stocks={stocks}
                />
            </div>





        </div>
    );

}

export default Analytics;