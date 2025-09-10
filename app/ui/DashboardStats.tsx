interface StatsCardProps {
  title: string;
  value: string | number;
  bgColor: string;
  icon?: string;
}

function StatsCard({ title, value, bgColor, icon }: StatsCardProps) {
  return (
    <div className={`card ${bgColor} text-white`}>
      <div className="card-body text-center">
        <div className="d-flex align-items-center justify-content-center mb-2">
          {icon && <span className="me-2">{icon}</span>}
          <h3 className="mb-0">{value}</h3>
        </div>
        <p className="mb-0 small">{title}</p>
      </div>
    </div>
  );
}

interface DashboardStatsProps {
  currentlyBorrowed: number;
  totalBorrowed: number;
  semester: number | string;
  department: string;
}

export default function DashboardStats({ 
  currentlyBorrowed, 
  totalBorrowed, 
  semester, 
  department 
}: DashboardStatsProps) {
  return (
    <div className="row mb-4">
      <div className="col-md-3 mb-3">
        <StatsCard
          title="Currently Reading"
          value={currentlyBorrowed}
          bgColor="bg-primary"
          icon="📖"
        />
      </div>
      <div className="col-md-3 mb-3">
        <StatsCard
          title="Books Completed"
          value={totalBorrowed - currentlyBorrowed}
          bgColor="bg-success"
          icon="✅"
        />
      </div>
      <div className="col-md-3 mb-3">
        <StatsCard
          title="Current Semester"
          value={semester || 'N/A'}
          bgColor="bg-info"
          icon="🎓"
        />
      </div>
      <div className="col-md-3 mb-3">
        <StatsCard
          title="Department"
          value={department || 'N/A'}
          bgColor="bg-warning"
          icon="🏫"
        />
      </div>
    </div>
  );
}
