import { Suspense  } from 'react';
import Categories from '../categories';

const LeftAside = () => {
  return (
    <div>
      <Suspense fallback={<span className="loading loading-bars loading-md"></span>}>
        <Categories></Categories>
      </Suspense>
    </div>
  );
};

export default LeftAside;