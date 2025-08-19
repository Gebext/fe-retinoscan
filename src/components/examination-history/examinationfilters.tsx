'use client';

import { Filter, RotateCcw, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface ExaminationFiltersProperties {
  readonly doctors: string[];
  readonly patients: string[];
  readonly nurses: string[];
  readonly selectedDoctor: string;
  readonly selectedPatient: string;
  readonly selectedNurse: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly totalFiltered: number;
  readonly totalAll: number;
  readonly onDoctorChange: (value: string) => void;
  readonly onPatientChange: (value: string) => void;
  readonly onNurseChange: (value: string) => void;
  readonly onStartDateChange: (value: string) => void;
  readonly onEndDateChange: (value: string) => void;
  readonly onReset: () => void;
}

interface FilterSelectProperties {
  readonly id: string;
  readonly label: string;
  readonly placeholder: string;
  readonly value: string;
  readonly options: string[];
  readonly onChange: (value: string) => void;
}

function FilterSelect({
  id,
  label,
  placeholder,
  value,
  options,
  onChange
}: FilterSelectProperties) {
  return (
    <div className='space-y-2'>
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='all'>{placeholder}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function ExaminationFilters({
  doctors,
  patients,
  nurses,
  selectedDoctor,
  selectedPatient,
  selectedNurse,
  startDate,
  endDate,
  totalFiltered,
  totalAll,
  onDoctorChange,
  onPatientChange,
  onNurseChange,
  onStartDateChange,
  onEndDateChange,
  onReset
}: ExaminationFiltersProperties) {
  return (
    <Card className='border-0 shadow-sm'>
      <CardContent className='pt-6'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
          <FilterSelect
            id='doctor'
            label='Doctor:'
            placeholder='All Doctors'
            value={selectedDoctor}
            options={doctors}
            onChange={onDoctorChange}
          />
          <FilterSelect
            id='patient'
            label='Patient:'
            placeholder='All Patients'
            value={selectedPatient}
            options={patients}
            onChange={onPatientChange}
          />
          <FilterSelect
            id='nurse'
            label='Nurse:'
            placeholder='All Nurses'
            value={selectedNurse}
            options={nurses}
            onChange={onNurseChange}
          />

          <div className='space-y-2'>
            <Label htmlFor='startDate'>Start Date:</Label>
            <Input
              id='startDate'
              type='date'
              value={startDate}
              onChange={({ target }) => {
                onStartDateChange(target.value);
              }}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='endDate'>End Date:</Label>
            <Input
              id='endDate'
              type='date'
              value={endDate}
              onChange={({ target }) => {
                onEndDateChange(target.value);
              }}
            />
          </div>
        </div>

        <div className='mt-6 flex flex-col gap-3 border-t pt-4 sm:flex-row'>
          <Button className='flex items-center bg-blue-600 hover:bg-blue-700'>
            <Filter className='mr-2 h-4 w-4' />
            Filter
          </Button>
          <Button onClick={onReset} variant='outline' className='flex items-center'>
            <RotateCcw className='mr-2 h-4 w-4' />
            Reset
          </Button>
          <div className='flex items-center text-sm text-gray-600'>
            <Search className='mr-2 h-4 w-4' />
            Showing {totalFiltered} of {totalAll} examinations
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
