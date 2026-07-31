import React from 'react';

interface NotificationModalProps {
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({ onClose }) => {
  const notifications = [
    {
      id: 'n-1',
      title: 'Flight Price Alert: Santorini',
      time: '10m ago',
      desc: 'Direct flights from ATH to JTR dropped 15% for your June travel dates.',
      icon: 'flight_land',
      highlight: true,
    },
    {
      id: 'n-2',
      title: 'Weather Forecast Update',
      time: '2h ago',
      desc: 'Santorini: Sunny skies expected all week (26°C avg). Perfect caldera hiking weather.',
      icon: 'wb_sunny',
      highlight: false,
    },
    {
      id: 'n-3',
      title: 'VoyaAI VIP Perks Activated',
      time: '1d ago',
      desc: 'Complimentary champagne welcome added for your Andronis Suite reservation.',
      icon: 'star',
      highlight: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 space-y-4 relative border border-white/10 shadow-2xl">
        <div className="flex justify-between items-center border-b border-white/5 pb-3">
          <h2 className="font-sora text-xl font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-[#57f1db]">notifications</span>
            <span>Travel Notifications</span>
          </h2>
          <button onClick={onClose} className="text-[#859490] hover:text-white">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-xl border transition-colors space-y-1 ${
                n.highlight
                  ? 'bg-[#2dd4bf]/10 border-[#2dd4bf]/30'
                  : 'bg-[#171c25] border-white/5'
              }`}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-sora font-semibold text-white text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#57f1db] text-base">{n.icon}</span>
                  <span>{n.title}</span>
                </h3>
                <span className="font-mono-code text-[10px] text-[#859490]">{n.time}</span>
              </div>
              <p className="font-geist text-xs text-[#bacac5] pl-6">{n.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 glass-panel text-[#bacac5] font-sora text-xs rounded-xl hover:text-white"
        >
          Dismiss All
        </button>
      </div>
    </div>
  );
};
