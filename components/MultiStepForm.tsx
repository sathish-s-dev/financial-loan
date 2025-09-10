import React, { useState } from 'react';
import { UserIcon, MapPinIcon, DocumentTextIcon, LockShieldIcon, EnvelopeIcon, PhoneIcon, CalendarIcon, EyeIcon, EyeSlashIcon, CheckIcon, UserCircleIcon } from './Icons';
import { ArrowBigRight, ArrowLeft, ArrowRight, BedDouble, Check, File, PinIcon, ShieldAlert, User2, UserCircle } from 'lucide-react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { SelectField } from './ui/SelectField/SelectField';
import { DatePicker } from './ui/DatePicker/DatePicker';
import StepBar from './StepBar';

const steps = [
    { name: 'Personal Information', Icon: User2 },
    { name: 'Address & Employment', Icon: PinIcon },
    { name: 'Financial Details', Icon: File },
    { name: 'Account Security', Icon: ShieldAlert },
];

// const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => (
//     <div className="flex items-center justify-center">
//         {steps.map((step, index) => (
//             <React.Fragment key={step.name}>
//                 <div className="flex flex-col items-center text-center w-20 md:w-auto">
//                     <div className={`size-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${index < currentStep ? 'bg-brand-navy-blue text-brand-navy-blue border-brand-natext-brand-navy-blue text-white' :
//                         currentStep === index ? 'text-brand-navy-blue' :
//                             'bg-white border-gray-300 text-gray-400'
//                         }`}>
//                         {index < currentStep ? <Check className="size-4" /> : <step.Icon className="size-4" />}
//                     </div>
//                     <p className={`mt-2 text-xs font-semibold ${currentStep === index ? 't-brand-natext-brand-navy-blue' :
//                         index < currentStep ? 'text-slate-700' :
//                             'text-gray-500'
//                         }`}>{step.name}</p>
//                 </div>
//                 {index < steps.length - 1 && (
//                     <div className={`flex-auto border-t-2 mx-2 md:mx-4 transition-all duration-300 ${currentStep > index ? 'border-brand-natext-brand-navy-blue' : 'border-gray-300'}`}></div>
//                 )}
//             </React.Fragment>
//         ))}
//     </div>
// );

const PersonalInformationForm: React.FC = () => (
    <>
        <div className="bg-emerald-50/50 p-4 rounded-lg flex items-center mb-6">
            <UserIcon className="w-6 h-6 text-brand-navy-blue mr-3" />
            <h2 className="text-lg font-semibold text-slate-800">Personal Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="first-name">First Name *</Label>
                <Input type="text" id="first-name" defaultValue="test" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring" />
            </div>
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="last-name">Last Name *</Label>
                <Input type="text" id="last-name" defaultValue="test" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div className="md:col-span-2">
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email Address *</Label>
                <div className="relative">
                    <File className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input type="email" id="email" defaultValue="test@gmail.com" className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
            <div className="md:col-span-2">
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                    <PhoneIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input type="tel" id="phone" defaultValue="9301901919" className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
            <div>
                <div className="relative">
                    <DatePicker />
                </div>
            </div>
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="ssn">Social Security Number *</Label>
                <Input type="password" id="ssn" defaultValue="123456789" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
        </div>
    </>
);

const AddressEmploymentForm: React.FC = () => (
    <>
        <div className="bg-emerald-50/50 p-4 rounded-lg flex items-center mb-6">
            <MapPinIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-lg font-semibold text-slate-800">Address & Employment</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="street-address">Street Address *</Label>
                <Input type="text" id="street-address" defaultValue="test" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="city">City *</Label>
                <Input type="text" id="city" defaultValue="test" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div>
                <SelectField
  id="state"
  label="State *"
  defaultValue="TN"
  placeholder="Select state"
  options={["CA", "FL", "NY", "TN", "TX"]}
/>
            </div>
            <div>
                <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="zip-code">ZIP Code *</Label>
                <Input type="text" id="zip-code" defaultValue="190390" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
            </div>
            <div className="md:col-span-2">
                <SelectField
  id="employment-status"
  label="Employment Status *"
  defaultValue="Unemployed"
  placeholder="Select employment status"
  options={[
    "Employed",
    "Unemployed",
    "Student",
    "Self-Employed",
    "Retired",
  ]}
/>
            </div>
        </div>
    </>
);

const FinancialDetailsForm: React.FC = () => (
    <>
        <div className="bg-emerald-50/50 p-4 rounded-lg flex items-center mb-6">
            <DocumentTextIcon className="w-6 h-6 text-blue-600 mr-3" />
            <h2 className="text-lg font-semibold text-slate-800">Financial Details</h2>
        </div>
        <div className="space-y-6">
            <div>
                <SelectField
                    id="annual-income"
                    label="Annual Income *"
                    defaultValue="$25,000 - $50,000"
                    options={[
                        "$0 - $25,000",
                        "$25,000 - $50,000",
                        "$50,000 - $100,000",
                        "$100,000+",
                    ]}
                />
            </div>
            <div>
                <SelectField
                    id="credit-score"
                    label="Credit Score *"
                    placeholder="Select Credit Score"
                    defaultValue="Fair (580-669)"
                    options={[
                        "Excellent (800-850)",
                        "Very Good (740-799)",
                        "Good (670-739)",
                        "Fair (580-669)",
                        "Poor (<580)",
                    ]}
                />

            </div>
            <div>
                <SelectField
                    id="banking-relationship"
                    label="Current Banking Relationship"
                    defaultValue="Citibank"
                    placeholder="Select a bank"
                    options={[
                        "Bank of America",
                        "Chase",
                        "Citibank",
                        "Wells Fargo",
                        "Other",
                        "None",
                    ]}
                />
            </div>
        </div>
    </>
);

const AccountSecurityForm: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <>
            <div className="bg-emerald-50/50 p-4 rounded-lg flex items-center mb-6">
                <LockShieldIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-lg font-semibold text-slate-800">Account Security</h2>
            </div>
            <div className="space-y-6">
                <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password *</Label>
                    <div className="relative">
                        <Input type={showPassword ? 'text' : 'password'} id="password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                            {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
                <div>
                    <Label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirm-password">Confirm Password *</Label>
                    <div className="relative">
                        <Input type={showConfirmPassword ? 'text' : 'password'} id="confirm-password" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">
                            {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-6 space-y-4">
                <div className="flex items-start">
                    <Input id="privacy" name="privacy" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 flex-shrink-0" />
                    <Label htmlFor="privacy" className="ml-3 text-sm text-gray-600">
                        I agree to the <a href="#" className="font-medium text-blue-600 hover:underline">Privacy Policy</a> and consent to the processing of my personal data. *
                    </Label>
                </div>
                <div className="flex items-start">
                    <Input id="marketing" name="marketing" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 flex-shrink-0" />
                    <Label htmlFor="marketing" className="ml-3 text-sm text-gray-600">
                        I would like to receive marketing communications about loan products and financial services.
                    </Label>
                </div>
            </div>
        </>
    );
};


export const MultiStepForm: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(2);

    const handleNext = () => {
        setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    };

    const handlePrevious = () => {
        setCurrentStep(prev => (prev > 0 ? prev - 1 : prev));
    };

    const renderStep = () => {
        switch (currentStep) {
            case 0:
                return <PersonalInformationForm />;
            case 1:
                return <AddressEmploymentForm />;
            case 2:
                return <FinancialDetailsForm />;
            case 3:
                return <AccountSecurityForm />;
            default:
                return null;
        }
    }

    return (
        <div className="bg-white rounded-xl max-w-2xl mx-auto shadow-lg p-6 md:p-10 sticky top-6">
            {/* <Steps steps={steps} /> */}
            {/* <StepBar steps={steps} current={current} completed={completed} sx={{ mb: 4 }} /> */}
            <div className="mt-10">
                {renderStep()}
            </div>
            <div className="mt-8 flex justify-between gap-6 items-center">
                <button
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="md:px-6 px-2 py-2 flex gap-1 items-center text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ArrowLeft className="size-4" /> Previous
                </button>
                {currentStep < steps.length - 1 ? (
                    <button
                        onClick={handleNext}
                        className="px-8 py-2 flex gap-1 items-center hover:cursor-pointer text-sm font-medium text-black bg-brand-green rounded-md shadow-sm hover:opacity-90 transition-opacity"
                    >
                        Next <ArrowRight className="size-4" />
                    </button>
                ) : (
                    <button
                        onClick={() => alert('Registration Complete!')}
                        className="md:px-6 px-2 py-2 text-xs md:text-sm font-medium cursor-pointer text-brand-navy-blue bg-brand-green rounded-md shadow-sm hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                        Complete Registration <UserCircle className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    );
};
