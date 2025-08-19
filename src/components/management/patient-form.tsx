import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import { type Patient } from '../hooks/use-patients';

interface PatientFormProperties {
  readonly patient?: Patient;
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onSave: (patient: Partial<Patient>) => void;
}

export function PatientForm({ patient, open, onClose, onSave }: PatientFormProperties) {
  const [formData, setFormData] = useState<Partial<Patient>>({
    name: patient?.name ?? '',
    email: patient?.email ?? '',
    phone: patient?.phone ?? '',
    age: patient?.age ?? 0,
    gender: patient?.gender ?? 'Male',
    address: patient?.address ?? '',
    drLevel: patient?.drLevel ?? 'No DR',
    status: patient?.status ?? 'Active',
    assignedDoctor: patient?.assignedDoctor ?? '',
    emergencyContact: patient?.emergencyContact ?? ''
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleChange = (field: keyof Patient, value: string | number) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
        <DialogHeader>
          <DialogTitle>{patient ? 'Edit Patient' : 'Add New Patient'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <Label htmlFor='name'>Full Name</Label>
              <Input
                id='name'
                value={formData.name}
                onChange={(event) => {
                  handleChange('name', event.target.value);
                }}
                required
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='email'>Email</Label>
              <Input
                id='email'
                type='email'
                value={formData.email}
                onChange={(event) => {
                  handleChange('email', event.target.value);
                }}
                required
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='phone'>Phone</Label>
              <Input
                id='phone'
                value={formData.phone}
                onChange={(event) => {
                  handleChange('phone', event.target.value);
                }}
                required
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='age'>Age</Label>
              <Input
                id='age'
                type='number'
                value={formData.age}
                onChange={(event) => {
                  handleChange('age', Number.parseInt(event.target.value));
                }}
                required
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='gender'>Gender</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) => {
                  handleChange('gender', value);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Male'>Male</SelectItem>
                  <SelectItem value='Female'>Female</SelectItem>
                  <SelectItem value='Other'>Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='drLevel'>DR Level</Label>
              <Select
                value={formData.drLevel}
                onValueChange={(value) => {
                  handleChange('drLevel', value);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='No DR'>No DR</SelectItem>
                  <SelectItem value='Mild'>Mild</SelectItem>
                  <SelectItem value='Moderate'>Moderate</SelectItem>
                  <SelectItem value='Severe'>Severe</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='status'>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => {
                  handleChange('status', value);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='Active'>Active</SelectItem>
                  <SelectItem value='Inactive'>Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className='space-y-2'>
              <Label htmlFor='assignedDoctor'>Assigned Doctor</Label>
              <Input
                id='assignedDoctor'
                value={formData.assignedDoctor}
                onChange={(event) => {
                  handleChange('assignedDoctor', event.target.value);
                }}
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='emergencyContact'>Emergency Contact</Label>
              <Input
                id='emergencyContact'
                value={formData.emergencyContact}
                onChange={(event) => {
                  handleChange('emergencyContact', event.target.value);
                }}
              />
            </div>
          </div>
          <div className='space-y-2'>
            <Label htmlFor='address'>Address</Label>
            <Textarea
              id='address'
              value={formData.address}
              onChange={(event) => {
                handleChange('address', event.target.value);
              }}
              rows={2}
            />
          </div>

          <DialogFooter>
            <Button type='button' variant='outline' onClick={onClose}>
              Cancel
            </Button>
            <Button type='submit'>{patient ? 'Update' : 'Create'} Patient</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
