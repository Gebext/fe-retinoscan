'use client';

import { useEffect } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as yup from 'yup';
import { type ObjectSchema } from 'yup';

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

import { DoctorFormData } from '../hooks/use-doctors';
import { Doctor } from '../pages/manage-doctor';

// Impor tipe dari file terpusat

interface DoctorFormProperties {
  readonly doctor?: Doctor;
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onSave: (data: DoctorFormData, doctorId?: number) => Promise<void>;
}

// --- SKEMA YANG SUDAH DIPERBAIKI ---
// Skema ini sekarang 100% cocok dengan tipe DoctorFormData
const doctorSchema: ObjectSchema<DoctorFormData> = yup.object({
  name: yup.string().required('Nama lengkap wajib diisi'),
  email: yup.string().email('Format email tidak valid').required('Email wajib diisi'),
  phone: yup.string().required('Nomor telepon wajib diisi'),
  age: yup
    .number()
    .typeError('Umur harus berupa angka')
    .positive('Umur harus positif')
    .integer()
    .required('Umur wajib diisi'),
  gender: yup.string().oneOf(['male', 'female', 'other']).required('Jenis kelamin wajib diisi'),
  address: yup.string().required('Alamat wajib diisi'),
  department: yup.string().optional(), // Cocok dengan `department?: string`
  experience: yup
    .number()
    .typeError('Pengalaman harus berupa angka')
    .positive('Harus angka positif')
    .integer()
    .optional() // Cocok dengan `experience?: number`
    .transform((value) => (Number.isNaN(value) ? undefined : value)),
  status: yup.string().oneOf(['Available', 'Busy', 'On Leave', 'Inactive']).required(),
  specialty: yup.string().required('Spesialisasi wajib diisi'),
  licenseNumber: yup.string().required('Nomor lisensi wajib diisi')
});

// --- KOMPONEN UTAMA ---

export function DoctorForm({ doctor, open, onClose, onSave }: DoctorFormProperties) {
  const isEditMode = !!doctor;

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<DoctorFormData>({
    resolver: yupResolver(doctorSchema)
  });

  useEffect(() => {
    if (open) {
      if (doctor) {
        reset(doctor);
      } else {
        // Reset ke nilai default untuk dokter baru
        reset({
          name: '',
          email: '',
          phone: '',
          age: undefined, // Mulai dengan field umur kosong
          gender: 'male',
          address: '',
          department: '',
          experience: undefined,
          status: 'Available',
          specialty: 'Ophthalmologist',
          licenseNumber: ''
        });
      }
    }
  }, [doctor, open, reset]);

  const processForm = async (data: DoctorFormData) => {
    try {
      await onSave(data, doctor?.id);
      toast.success(
        isEditMode ? 'Data Dokter berhasil diperbarui!' : 'Dokter baru berhasil dibuat!'
      );
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Gagal menyimpan data dokter.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-2xl'>
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Dokter' : 'Tambah Dokter Baru'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(processForm)} className='space-y-4 pt-4'>
          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            {/* Name */}
            <div className='space-y-1'>
              <Label htmlFor='name'>Nama Lengkap</Label>
              <Input id='name' {...register('name')} />
              {errors.name && <p className='text-sm text-red-500'>{errors.name.message}</p>}
            </div>
            {/* Email */}
            <div className='space-y-1'>
              <Label htmlFor='email'>Email</Label>
              <Input id='email' type='email' {...register('email')} />
              {errors.email && <p className='text-sm text-red-500'>{errors.email.message}</p>}
            </div>
            {/* Phone */}
            <div className='space-y-1'>
              <Label htmlFor='phone'>Telepon</Label>
              <Input id='phone' {...register('phone')} />
              {errors.phone && <p className='text-sm text-red-500'>{errors.phone.message}</p>}
            </div>
            {/* Age */}
            <div className='space-y-1'>
              <Label htmlFor='age'>Umur</Label>
              <Input id='age' type='number' {...register('age')} />
              {errors.age && <p className='text-sm text-red-500'>{errors.age.message}</p>}
            </div>
            {/* Gender */}
            <div className='space-y-1'>
              <Label htmlFor='gender'>Jenis Kelamin</Label>
              <Controller
                name='gender'
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='male'>Laki-laki</SelectItem>
                      <SelectItem value='female'>Perempuan</SelectItem>
                      <SelectItem value='other'>Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.gender && <p className='text-sm text-red-500'>{errors.gender.message}</p>}
            </div>
            {/* License Number */}
            <div className='space-y-1'>
              <Label htmlFor='licenseNumber'>Nomor Lisensi</Label>
              <Input id='licenseNumber' {...register('licenseNumber')} />
              {errors.licenseNumber && (
                <p className='text-sm text-red-500'>{errors.licenseNumber.message}</p>
              )}
            </div>
            {/* Specialty */}
            <div className='space-y-1'>
              <Label htmlFor='specialty'>Spesialisasi</Label>
              <Controller
                name='specialty'
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Ophthalmologist'>Ophthalmologist</SelectItem>
                      <SelectItem value='Retinal Specialist'>Retinal Specialist</SelectItem>
                      <SelectItem value='Retinal Surgeon'>Retinal Surgeon</SelectItem>
                      <SelectItem value='Pediatric Ophthalmologist'>
                        Pediatric Ophthalmologist
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.specialty && (
                <p className='text-sm text-red-500'>{errors.specialty.message}</p>
              )}
            </div>
            {/* Experience */}
            <div className='space-y-1'>
              <Label htmlFor='experience'>Pengalaman (Tahun)</Label>
              <Input id='experience' type='number' {...register('experience')} />
              {errors.experience && (
                <p className='text-sm text-red-500'>{errors.experience.message}</p>
              )}
            </div>
            {/* Department */}
            <div className='space-y-1'>
              <Label htmlFor='department'>Departemen</Label>
              <Input id='department' {...register('department')} />
              {errors.department && (
                <p className='text-sm text-red-500'>{errors.department.message}</p>
              )}
            </div>
            {/* Status */}
            <div className='space-y-1'>
              <Label htmlFor='status'>Status</Label>
              <Controller
                name='status'
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Available'>Tersedia</SelectItem>
                      <SelectItem value='Busy'>Sibuk</SelectItem>
                      <SelectItem value='On Leave'>Cuti</SelectItem>
                      <SelectItem value='Inactive'>Tidak Aktif</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && <p className='text-sm text-red-500'>{errors.status.message}</p>}
            </div>
          </div>
          {/* Address */}
          <div className='space-y-1 md:col-span-2'>
            <Label htmlFor='address'>Alamat</Label>
            <Textarea id='address' {...register('address')} rows={3} />
            {errors.address && <p className='text-sm text-red-500'>{errors.address.message}</p>}
          </div>
          <DialogFooter className='pt-4'>
            <Button type='button' variant='outline' onClick={onClose}>
              Batal
            </Button>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : isEditMode ? 'Perbarui Dokter' : 'Buat Dokter'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
