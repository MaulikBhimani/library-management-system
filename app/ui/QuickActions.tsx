import Link from 'next/link';

export default function QuickActions() {
  const actions = [
    {
      href: '/',
      label: 'Browse Books',
      icon: '🔍',
      color: 'btn-outline-primary'
    },
    {
      href: '/student/books',
      label: 'My Books',
      icon: '📚',
      color: 'btn-outline-success'
    },
    {
      href: '/student/profile',
      label: 'Edit Profile',
      icon: '👤',
      color: 'btn-outline-info'
    }
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h5>⚡ Quick Actions</h5>
      </div>
      <div className="card-body">
        <div className="d-grid gap-2">
          {actions.map((action) => (
            <Link 
              key={action.href}
              href={action.href} 
              className={`btn ${action.color}`}
            >
              {action.icon} {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
