import { useEffect } from 'react';

import { Loader2, Upload } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

export interface Person {
  readonly id: number;
  readonly name: string;
}

interface AnalysisSettingsProperties {
  readonly selectedModel: string;
  readonly setSelectedModel: (model: string) => void;
  readonly selectedDoctor: string;
  readonly setSelectedDoctor: (doctor: string) => void;
  readonly selectedPatient: string;
  readonly setSelectedPatient: (patient: string) => void;
  readonly selectedNurse: string;
  readonly setSelectedNurse: (nurse: string) => void;
  readonly onAnalyze: () => void;
  readonly isAnalyzing: boolean;
  readonly doctors: Person[];
  readonly patients: Person[];
  readonly nurses: Person[];
  readonly setDoctors: React.Dispatch<React.SetStateAction<Person[]>>;
  readonly setPatients: React.Dispatch<React.SetStateAction<Person[]>>;
  readonly setNurses: React.Dispatch<React.SetStateAction<Person[]>>;
}

const models = ['DenseNet121', 'ResNet50', 'VGG16', 'MobileNetV2', 'EfficientNet_B0'];

export default function AnalysisSettings({
  selectedModel,
  setSelectedModel,
  selectedDoctor,
  setSelectedDoctor,
  selectedPatient,
  setSelectedPatient,
  selectedNurse,
  setSelectedNurse,
  onAnalyze,
  isAnalyzing,
  doctors,
  patients,
  nurses,
  setDoctors,
  setPatients,
  setNurses
}: AnalysisSettingsProperties) {
  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        const endpoints = {
          doctors: 'http://127.0.0.1:5050/doctors',
          patients: 'http://127.0.0.1:5050/patients',
          nurses: 'http://127.0.0.1:5050/users'
        };

        const [doctorsResponse, patientsResponse, nursesResponse] = await Promise.all([
          fetch(endpoints.doctors),
          fetch(endpoints.patients),
          fetch(endpoints.nurses)
        ]);

        if (!doctorsResponse.ok || !patientsResponse.ok || !nursesResponse.ok) {
          console.error('Failed to fetch one or more resources');
          return;
        }

        const doctorsJson = (await doctorsResponse.json()) as { data: Person[] };
        const patientsJson = (await patientsResponse.json()) as { data: Person[] };
        const nursesJson = (await nursesResponse.json()) as { users: Person[] };

        setDoctors(doctorsJson.data);
        setPatients(patientsJson.data);
        setNurses(nursesJson.users);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    void fetchData();
  }, [setDoctors, setPatients, setNurses]);

  const renderSelect = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    options: Person[],
    placeholder: string
  ) => (
    <div className='space-y-2'>
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.id} value={opt.id.toString()}>
              {opt.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <Card className='border-0 shadow-sm'>
      <CardHeader>
        <CardTitle className='text-lg'>Analysis Settings</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Model Selection */}
        {renderSelect(
          'model',
          'Select Model',
          selectedModel,
          setSelectedModel,
          models.map((m, index) => ({ id: index, name: m })),
          'Choose a model'
        )}

        {/* Staff Selection */}
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          {renderSelect(
            'doctor',
            'Select Doctor *',
            selectedDoctor,
            setSelectedDoctor,
            doctors,
            'Choose a doctor'
          )}
          {renderSelect(
            'patient',
            'Select Patient *',
            selectedPatient,
            setSelectedPatient,
            patients,
            'Choose a patient'
          )}
        </div>

        {renderSelect(
          'nurse',
          'Select Nurse *',
          selectedNurse,
          setSelectedNurse,
          nurses,
          'Choose a nurse'
        )}

        {/* Analyze Button */}
        <div className='pt-4'>
          <Button
            onClick={onAnalyze}
            disabled={!selectedDoctor || !selectedPatient || isAnalyzing}
            className='w-full bg-blue-600 hover:bg-blue-700'
            size='lg'
          >
            {isAnalyzing ? (
              <>
                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                Analyzing...
              </>
            ) : (
              <>
                <Upload className='mr-2 h-4 w-4' />
                Upload and Analyze
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
