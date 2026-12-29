import { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', maxWidth: '600px' }}>
      <h1>CareConnect RO</h1>
      <p>Find trusted home caregivers for elderly parents in Romania.</p>
      <p>High demand. Limited reliable supply. We make matching simple and safe.</p>
      <section>
        <h2>I need care for a family member</h2>
        <form>
          <input placeholder="City" style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%' }} />
          <input placeholder="Hours per week" style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%' }} />
          <textarea placeholder="What kind of help?" style={{ display: 'block', margin: '0.5rem 0', padding: '0.5rem', width: '100%', height: '80px' }} />
          <button style={{ padding: '0.5rem 1rem' }}>Find caregiver</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
