import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react';
import { IonRange } from '@ionic/react';
import { IonInput, IonItem, IonList } from '@ionic/react';
import { IonButton } from '@ionic/react';
import { IonLabel } from '@ionic/react';
import './Home.css';
import { useEffect, useState } from 'react';

interface HistoryEntry {
  bmi: number;
  category: string;
  date: string;
}

const STORAGE_KEY = 'bmi_history'

const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obesity'
}

const bmiToRange = (bmi: number): number => {
  return Math.min(100, Math.max(0, ((bmi - 15) / (40 - 15)) * 100));
}

const Home: React.FC = () => {

  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(75);
  const [bmi, setBmi] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setHistory(JSON.parse(stored));
    }
  }, []);

  const handleCalc = () => {
    if (!height || !weight) return;

    const calculated = parseFloat((weight / ((height / 100) ** 2)).toFixed(1));
    setBmi(calculated);

    const entry: HistoryEntry = {
      bmi : calculated,
      category : getBMICategory(calculated),
      date: new Date().toLocaleString(), 
    };

    const updated = [entry, ...history];
    setHistory(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleReset = () => {
    setHeight(175);
    setWeight(75);
    setBmi(null);
  }

  const category = bmi !== null ? getBMICategory(bmi) : null

  const categoryClass = (cat: string) => {
    return category?.toLowerCase() === cat.toLowerCase() ? `el el--${cat.toLowerCase()}` : 'el'; 
  }

  const handleClear = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  const itemCategoryClass = (cat: string) => `el--${cat.toLowerCase()}`;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>BMI Calculator</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">BMI Calculator</IonTitle>
          </IonToolbar>
        </IonHeader>

            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Calculator</IonCardTitle>
              </IonCardHeader>
        
              <IonCardContent>
                <IonItem>
                  <IonInput value={height} label="Height (cm)" labelPlacement="floating" type="number" min="100" max="300" onIonInput={(e) => setHeight(Number(e.detail.value))}></IonInput>
                </IonItem>
                <IonItem>
                  <IonInput value={weight} label="Weight (kg)" labelPlacement="floating" type="number" min="30" max="500" onIonInput={(e) => setWeight(Number(e.detail.value))}></IonInput>
                </IonItem>

                <IonButton shape='round' expand='block' onClick={handleCalc}>Calculate</IonButton>
                <IonButton shape='round' fill="outline" expand='block' onClick={handleReset}>Reset</IonButton>
              </IonCardContent>
            </IonCard>

            {bmi !== null && (
              <IonCard>
                <IonCardContent>
                  <h1>Calculated BMI: {bmi}</h1>
                  <h2>Category: {category}</h2>
                  <div className="range">
                    <p>15</p>
                    <IonRange aria-label="BMI range" value={bmiToRange(bmi)} pin={false} disabled></IonRange>
                    <p>40</p>
                  </div>
                  <div className="nav">
                    <div className={categoryClass('underweight')}>
                      <h4>&lt; 18.5</h4>
                      <p>underweight</p>
                    </div>
                    <div className={categoryClass('normal')}>
                      <h4>18.5 - 25</h4>
                      <p>normal</p>
                    </div>
                    <div className={categoryClass('overweight')}>
                      <h4>25 - 30</h4>
                      <p>overweight</p>
                    </div>
                    <div className={categoryClass('obesity')}>
                      <h4>&gt; 30 </h4>
                      <p>obesity</p>
                    </div>
                    
                  </div>
                </IonCardContent>
              </IonCard>
            )}

            { history.length > 0 && (
              <IonCard>
                <IonCardHeader>
                  <IonCardTitle>History</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <IonList>
                    {history.map((entry, index) => (
                      <IonItem className={itemCategoryClass(entry.category)} key={index}>
                        <IonLabel>BMI: {entry.bmi} - <strong>{entry.category}</strong> <p>{entry.date}</p></IonLabel>
                      </IonItem>
                    ))}
                  </IonList>
                </IonCardContent>
                <IonButton shape='round' fill='outline' color="danger" expand="block" onClick={handleClear}>Clear History</IonButton>
              </IonCard>            
            )}

      </IonContent>
    </IonPage>
  );
};

export default Home;
