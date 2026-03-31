import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UpdateClientSchema, UpdateClientDto } from '@/lib/schemas/client.schema';
import { useUpdateClient } from '../hooks/useClients';
import { EditClientModal } from '../components/EditClientModal';
import { Client } from '@/types/models.types';
import { useEffect } from 'react';
import { useToast } from '@/contexts/ToastContext';

interface EditClientContainerProps {
  client: Client;
  open: boolean;
  onClose: () => void;
}

export function EditClientContainer({ client, open, onClose }: EditClientContainerProps) {
  const updateClientMutation = useUpdateClient();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UpdateClientDto>({
    resolver: zodResolver(UpdateClientSchema),
    defaultValues: {
      firstName: client.firstName,
      lastName: client.lastName,
      email: client.email,
      phone: client.phone || '',
      dateOfBirth: client.dateOfBirth ? new Date(client.dateOfBirth).toISOString().split('T')[0] : '',
      height: client.height || undefined,
      weight: client.weight || undefined,
      goals: client.goals || '',
      medicalNotes: client.medicalNotes || '',
    },
  });

  // Reset form when client changes or modal opens
  useEffect(() => {
    if (open) {
      reset({
        firstName: client.firstName,
        lastName: client.lastName,
        email: client.email,
        phone: client.phone || '',
        dateOfBirth: client.dateOfBirth ? new Date(client.dateOfBirth).toISOString().split('T')[0] : '',
        height: client.height || undefined,
        weight: client.weight || undefined,
        goals: client.goals || '',
        medicalNotes: client.medicalNotes || '',
      });
    }
  }, [client, open, reset]);

  const onSubmit = (data: UpdateClientDto) => {
    // Remove empty strings and convert them to undefined
    const cleanedData: UpdateClientDto = {
      ...data,
      phone: data.phone || undefined,
      dateOfBirth: data.dateOfBirth || undefined,
      goals: data.goals || undefined,
      medicalNotes: data.medicalNotes || undefined,
    };

    updateClientMutation.mutate(
      { id: client.id, data: cleanedData },
      {
        onSuccess: () => {
          toast.success('Client information updated successfully');
          onClose();
        },
        onError: (error: Error) => {
          console.error('Failed to update client:', error);
          toast.error(error.message || 'Failed to update client');
        },
      }
    );
  };

  return (
    <EditClientModal
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      register={register}
      errors={errors}
      isLoading={updateClientMutation.isPending}
    />
  );
}
