

```javascript
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { Film, Upload } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'StreamBox - Personal Video Streaming',
  description: 'Your personal video streaming platform',
};

export default function RootLayout({ children }) {
  return (
    
      
        
          
            
              
                
                StreamBox
              
              
                
                  Home
                
                
                  
                  Upload
                
              
            
          
          {children}
        
      
    
  );
}
```
