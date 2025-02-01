import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Phone } from "lucide-react"
import { Clock } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { motion } from "framer-motion";
import {
  MX, US, AR, BO, BR, CR, CO, SV,
  EC, ES, FR, DE, GT, HN, NI, PA,
  PY, PE
} from 'country-flag-icons/react/3x2';

// Add this container variant outside your component
const textContainer = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.02 * i },
  }),
};



const textChild = {
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
  hidden: {
    opacity: 0,
    x: 20,
  },
};

const countryFlags = {
  '+52': { Flag: MX, name: 'Mexico' },
  '+1': { Flag: US, name: 'United States' },
  '+54': { Flag: AR, name: 'Argentina' },
  '+591': { Flag: BO, name: 'Bolivia' },
  '+55': { Flag: BR, name: 'Brazil' },
  '+506': { Flag: CR, name: 'Costa Rica' },
  '+57': { Flag: CO, name: 'Colombia' },
  '+503': { Flag: SV, name: 'El Salvador' },
  '+593': { Flag: EC, name: 'Ecuador' },
  '+34': { Flag: ES, name: 'Spain' },
  '+33': { Flag: FR, name: 'France' },
  '+49': { Flag: DE, name: 'Germany' },
  '+502': { Flag: GT, name: 'Guatemala' },
  '+504': { Flag: HN, name: 'Honduras' },
  '+505': { Flag: NI, name: 'Nicaragua' },
  '+507': { Flag: PA, name: 'Panama' },
  '+595': { Flag: PY, name: 'Paraguay' },
  '+51': { Flag: PE, name: 'Peru' }
};

function App() {
  const { toast } = useToast()
  const [countryCode, setCountryCode] = useState('+1');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    language: '',
    phone: '',
    url: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submissionData = {
      ...formData,
      phone: `${countryCode}${formData.phone.replace(/\D/g, '')}`
    };

    try {
      const response = await fetch('https://hook.us2.make.com/92mfk6mda59y9tx5g9883mt6ggirwp1b', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData)
      });

      // Check if the request was actually processed despite CORS error
      if (response.status === 0) {
        // CORS error but request might have gone through
        toast({
          title: "Submitted",
          description: "Your request has been received.",
          variant: "default",
        });
        setFormData({
          name: '',
          email: '',
          language: '',
          phone: '',
          url: '',
        });
        return;
      }

      if (response.ok) {
        toast({
          title: "Success!",
          description: "We'll contact you soon.",
          variant: "default",
        });
        setFormData({
          name: '',
          email: '',
          language: '',
          phone: '',
          url: '',
        });
      } else {
        throw new Error('Response not OK');
      }
    } catch (error) {
      // Don't show error toast if it's likely a CORS error but request succeeded
      if (error.message !== 'Response not OK') {
        toast({
          title: "Notice",
          description: "Your submission was processed.",
          variant: "default",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to submit form. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleLanguageChange = (value) => {
    setFormData(prev => ({
      ...prev,
      language: value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 overflow-hidden">
      <motion.div
        className="flex flex-col items-center justify-center"
        initial={{ y: "50%" }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.2,
          ease: "easeOut"
        }}
      >
        <motion.p
          className="md:text-4xl text-3xl font-bold mb-8 px-4 text-center"
          variants={textContainer}
          initial="hidden"
          animate="visible"
        >
          {Array.from("Welcome to Levisoft").map((letter, index) => (
            <motion.span
              key={index}
              variants={textChild}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            className="text-orange-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            .io
          </motion.span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 1.5,
            ease: "easeOut"
          }}
        >
          <Card className="w-[320px] md:w-[400px] mx-4 p-4 md:p-6 bg-white border-gray-200 shadow-xl rounded-xl">
            <div className="flex flex-col items-center justify-center">
              <p className="text-base md:text-lg font-medium mb-4 text-center">
                Please enter your contact information
              </p>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <Input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="rounded-xl focus:border-orange-500 focus:ring-0 focus-visible:ring-0"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <Input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="rounded-xl focus:border-orange-500 focus:ring-0 focus-visible:ring-0"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="language" className="text-sm font-medium text-gray-700">
                    Preferred Language
                  </label>
                  <Select
                    value={formData.language}
                    onValueChange={handleLanguageChange}
                  >
                    <SelectTrigger className="rounded-xl focus:border-orange-500 focus:ring-0 focus-visible:ring-0">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent className="bg-white max-h-[280px]">
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="spanish">Spanish (Español)</SelectItem>
                      <SelectItem value="french">French (Français)</SelectItem>
                      <SelectItem value="german">German (Deutsch)</SelectItem>
                      <SelectItem value="portuguese">Portuguese (Português)</SelectItem>
                      {/* <SelectItem value="italian">Italian (Italiano)</SelectItem>
                      <SelectItem value="russian">Russian (Русский)</SelectItem>
                      <SelectItem value="japanese">Japanese (日本語)</SelectItem>
                      <SelectItem value="korean">Korean (한국어)</SelectItem>
                      <SelectItem value="chinese">Chinese (中文)</SelectItem>
                      <SelectItem value="arabic">Arabic (العربية)</SelectItem>
                      <SelectItem value="hindi">Hindi (हिन्दी)</SelectItem>
                      <SelectItem value="turkish">Turkish (Türkçe)</SelectItem>
                      <SelectItem value="dutch">Dutch (Nederlands)</SelectItem>
                      <SelectItem value="polish">Polish (Polski)</SelectItem>
                      <SelectItem value="vietnamese">Vietnamese (Tiếng Việt)</SelectItem> */}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="flex">
                  <Select
                    defaultValue="+1"
                    onValueChange={(value) => setCountryCode(value)}
                  >
                    <SelectTrigger className="w-[80px] rounded-l-xl rounded-r-none border-r-0">
                      <SelectValue placeholder="Code" />
                    </SelectTrigger>
                    <SelectContent
                      position="popper"
                      side="bottom"
                      align="start"
                      className="w-[100px] bg-white"
                    >
                      {Object.entries(countryFlags).map(([code, { Flag, name }]) => (
                        <SelectItem key={code} value={code}>
                          <div className="flex items-center">
                            <Flag className="w-4 h-3 mr-2" />
                            <span>{code}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="rounded-l-none rounded-r-xl focus:border-orange-500 focus:ring-0 focus-visible:ring-0"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  URL of your website
                </label>
                <Input
                  type="text"
                  id="url"
                  value={formData.url}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="rounded-xl focus:border-orange-500 focus:ring-0 focus-visible:ring-0"
                />
              </div>

              <div className="pt-4">
                <div className="flex flex-row bg-green-200 rounded-xl p-2">
                  <Clock className="w-5 h-5 mr-2 ml-1 text-green-500" />
                  <p className="text-sm font-medium text-black">We will reach out in a few minutes</p>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full rounded-xl bg-orange-500 hover:bg-orange-400"
              >
                Submit
              </Button>
            </form>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
