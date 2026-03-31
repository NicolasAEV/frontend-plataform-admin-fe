import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { UpdateClientDto } from '@/lib/schemas/client.schema';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { User, Mail, Phone, Calendar, Ruler, Weight, Target } from 'lucide-react';

interface EditClientModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  register: UseFormRegister<UpdateClientDto>;
  errors: FieldErrors<UpdateClientDto>;
  isLoading: boolean;
}

export function EditClientModal({
  open,
  onClose,
  onSubmit,
  register,
  errors,
  isLoading,
}: EditClientModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800/95 backdrop-blur-sm border-0 text-white w-[95vw] max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <DialogHeader className="pb-6 border-b border-slate-700/50">
          <DialogTitle className="text-3xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
              <User className="h-5 w-5 text-white" />
            </div>
            Edit Client Information
          </DialogTitle>
          <DialogDescription className="text-slate-400 text-base mt-2">
            Update client details and save changes to keep their profile current
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-8 pt-6">
          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <User className="h-5 w-5 text-orange-500" />
              Personal Information
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-slate-300 font-medium text-sm">First Name *</Label>
                <Input
                  id="firstName"
                  {...register('firstName')}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 transition-all"
                  placeholder="Enter first name"
                />
                {errors.firstName && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.firstName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-slate-300 font-medium text-sm">Last Name *</Label>
                <Input
                  id="lastName"
                  {...register('lastName')}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 transition-all"
                  placeholder="Enter last name"
                />
                {errors.lastName && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.lastName.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-500" />
              Contact Information
            </h3>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300 font-medium text-sm">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 transition-all"
                  placeholder="client@example.com"
                />
                {errors.email && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.email.message}</p>
                )}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-300 font-medium text-sm">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="phone"
                      {...register('phone')}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 pl-10 transition-all"
                      placeholder="(123) 456-7890"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="text-slate-300 font-medium text-sm">Date of Birth</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    <Input
                      id="dateOfBirth"
                      type="date"
                      {...register('dateOfBirth')}
                      className="bg-slate-700/50 border-slate-600 text-white focus:border-orange-500 focus:ring-orange-500/20 h-11 pl-10 transition-all"
                    />
                  </div>
                  {errors.dateOfBirth && (
                    <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.dateOfBirth.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Physical Stats Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Ruler className="h-5 w-5 text-purple-500" />
              Physical Measurements
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="height" className="text-slate-300 font-medium text-sm">Height (cm)</Label>
                <div className="relative">
                  <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="height"
                    type="number"
                    step="0.1"
                    {...register('height', { valueAsNumber: true })}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 pl-10 transition-all"
                    placeholder="175.0"
                  />
                </div>
                {errors.height && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.height.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight" className="text-slate-300 font-medium text-sm">Weight (kg)</Label>
                <div className="relative">
                  <Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    {...register('weight', { valueAsNumber: true })}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 h-11 pl-10 transition-all"
                    placeholder="70.0"
                  />
                </div>
                {errors.weight && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.weight.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Goals & Notes Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-green-500" />
              Goals & Medical Notes
            </h3>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="goals" className="text-slate-300 font-medium text-sm">Fitness Goals</Label>
                <Textarea
                  id="goals"
                  {...register('goals')}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 min-h-[100px] resize-none transition-all"
                  placeholder="e.g., Lose weight, build muscle, improve endurance..."
                />
                {errors.goals && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.goals.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalNotes" className="text-slate-300 font-medium text-sm">Medical Notes</Label>
                <Textarea
                  id="medicalNotes"
                  {...register('medicalNotes')}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-orange-500 focus:ring-orange-500/20 min-h-[100px] resize-none transition-all"
                  placeholder="Any injuries, allergies, medications, or health conditions..."
                />
                {errors.medicalNotes && (
                  <p className="text-sm text-red-400 flex items-center gap-1">⚠ {errors.medicalNotes.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end pt-6 border-t border-slate-700/50">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isLoading}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-slate-500 px-6 h-11 transition-all"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 px-8 h-11 transition-all font-semibold"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </span>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
