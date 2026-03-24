import { motion } from "framer-motion";

interface FABCardProps {
  title: string;
  feature: string;
  advantage: string;
  benefit: string;
  index: number;
}

const FABCard = ({ title, feature, advantage, benefit, index }: FABCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="fab-card group"
    >
      <h3 className="font-semibold text-lg text-foreground mb-4 group-hover:text-accent transition-colors">
        {title}
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-foreground mt-1">{feature}</p>
        </div>
        
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Преимущество</span>
          <p className="text-sm text-foreground mt-1">{advantage}</p>
        </div>
        
        <div className="pt-2 border-t border-border">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">Выгода для вас</span>
          <p className="text-sm text-foreground mt-1 font-medium">{benefit}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default FABCard;
