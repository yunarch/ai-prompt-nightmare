import BadChat from './components/BadChat';

export const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden font-[Inter,system-ui,Segoe_UI,Roboto,'Helvetica Neue',Arial] bg-gradient-to-br from-[#ff00cc] to-[#00ffee] animate-hue relative">
      <BadChat />
    </div>
  );
};
