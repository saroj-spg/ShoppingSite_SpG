import React from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
const CommonForm = ({
  formControls,
  formData,
  setFormData,
  onSubmit,
  buttonText,
  isBtnDisabled,
  control,
}) => {
  const renderInputsByComponentType = (controlItem) => {
    const value = formData[controlItem.name] || '';

    switch (controlItem.componentType) {
      case 'input':
        return (
          <Input
            id={controlItem.name}
            name={controlItem.name}
            type={controlItem.type}
            placeholder={controlItem.placeholder}
            value={value}
            onChange={(e) =>
              setFormData({ ...formData, [controlItem.name]: e.target.value })
            }
            className="shadow-md focus:shadow-lg transition"
            autoComplete={controlItem.autoComplete || 'off'}
          />
        
        );

      case 'textarea':
        return (
          <Textarea
            id={controlItem.name}
            name={controlItem.name}
            placeholder={controlItem.placeholder}
            value={value}
            onChange={(e) =>
              setFormData({ ...formData, [controlItem.name]: e.target.value })
            }
            className="shadow-md focus:shadow-lg transition"
            rows={5}
          />
        );

      case 'select':
        return (
          <Select
            value={value}
            onValueChange={(val) =>
              setFormData({ ...formData, [controlItem.name]: val })
            }
          >
            <SelectTrigger className="w-full shadow-md border border-gray-200 focus:ring-2 focus:ring-primary focus:outline-none rounded-md bg-white">
              <SelectValue placeholder={controlItem.label} />
            </SelectTrigger>

            <SelectContent className="bg-white shadow-xl border border-gray-200 rounded-md max-h-60 overflow-y-auto z-50">
              {controlItem.options?.map((optionItem) => (
                <SelectItem
                  key={optionItem.id}
                  value={optionItem.id}
                  className="cursor-pointer px-4 py-2 hover:bg-muted hover:text-primary rounded-md transition"
                >
                  {optionItem.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      default:
        return (
          <Input
            id={controlItem.name}
            name={controlItem.name}
            type={controlItem.type}
            placeholder={controlItem.placeholder}
            value={value}
            onChange={(e) =>
              setFormData({ ...formData, [controlItem.name]: e.target.value })
            }
            className="shadow-md focus:shadow-lg transition"
          />
        );
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="flex flex-col gap-4">
        {formControls.map((controlItem) => (
          <div className="grid gap-1.5" key={controlItem.name}>
            <Label htmlFor={controlItem.name} className="text-sm font-medium text-gray-700">
              {controlItem.label}
            </Label>
            {renderInputsByComponentType(controlItem)}
          </div>
        ))}
      </div>

      <Button
        type="submit"
        disabled={isBtnDisabled}
        className={`mt-4 w-full bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition ${
          isBtnDisabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {buttonText || 'Submit'}
      </Button>
    </form>
  );
};

export default CommonForm;
