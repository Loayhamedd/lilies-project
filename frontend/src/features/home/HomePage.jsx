import Hero from './components/Hero';
import ValuePropBar from './components/ValuePropBar';
import CategoryGrid from './components/CategoryGrid';
import AppDownload from './components/AppDownload';

const HomePage = () => {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <ValuePropBar />
      <CategoryGrid />
      <AppDownload />
    </div>
  );
};

export default HomePage;