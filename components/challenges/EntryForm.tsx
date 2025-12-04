"use client";

import React, { useState, useRef } from 'react';
import { format, isAfter } from 'date-fns';
import { createClient } from '@/lib/supabase';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Camera, X } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';

type EntryFormProps = {
  challengeId: string;
  selectedDate: Date;
  existingEntry?: any;
  onEntrySubmitted?: () => void;
  onClose?: () => void;
  userId?: string;
  onReset?: () => void;
  challenge?: any;
};

export default function EntryForm({ 
  challengeId, 
  userId, 
  selectedDate, 
  existingEntry,
  onEntrySubmitted, 
  onClose,
  onReset,
  challenge
}: EntryFormProps) {
  const [postText, setPostText] = useState('');
  const [postPrivacy, setPostPrivacy] = useState('public');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // When selected files change, update the previews
  React.useEffect(() => {
    // Create object URLs for previews
    const objectUrls = selectedFiles.map(file => URL.createObjectURL(file));
    setPreviews(objectUrls);
    
    // Cleanup function to revoke object URLs
    return () => {
      objectUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...newFiles]);
    }
  };
  
  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handlePostSubmit = async () => {
    if (selectedFiles.length === 0 && !postText.trim()) {
      setPostError('Please add an image or note before posting');
      return;
    }
    
    // Check if entry date is before challenge start date
    if (challenge?.start_date) {
      const challengeStartDate = new Date(challenge.start_date);
      challengeStartDate.setHours(0, 0, 0, 0);
      
      const entryDate = new Date(selectedDate);
      entryDate.setHours(0, 0, 0, 0);
      
      if (entryDate < challengeStartDate) {
        setPostError('You cannot add entries for days before the challenge started');
        return;
      }
    }
    
    // Check if entry date is after challenge end date
    if (challenge?.end_date) {
      const challengeEndDate = new Date(challenge.end_date);
      challengeEndDate.setHours(0, 0, 0, 0);
      
      const entryDate = new Date(selectedDate);
      entryDate.setHours(0, 0, 0, 0);
      
      if (entryDate > challengeEndDate) {
        setPostError('You cannot add entries for days after the challenge ended');
        return;
      }
    }
    
    // Always check for future dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const entryDate = new Date(selectedDate);
    entryDate.setHours(0, 0, 0, 0);
    
    if (isAfter(entryDate, today)) {
      setPostError('You cannot add entries for future dates');
      return;
    }
    
    try {
      setPosting(true);
      setPostError(null);
      
      const supabase = createClient();
      const formattedDate = format(selectedDate, 'yyyy-MM-dd');
      let mediaUrls: string[] = [];
      
      // Upload media files
      if (selectedFiles.length > 0) {
        mediaUrls = await Promise.all(
          selectedFiles.map(async (file) => {
            const fileExt = file.name.split('.').pop();
            const fileName = `${userId}/${challengeId}/${formattedDate}/${Date.now()}.${fileExt}`;
            const filePath = `challenge-media/${fileName}`;
            
            const { data, error } = await supabase.storage
              .from('media')
              .upload(filePath, file);
            
            if (error) throw error;
            
            const { data: { publicUrl } } = supabase.storage
              .from('media')
              .getPublicUrl(filePath);
            
            return publicUrl;
          })
        );
      }
      
      // Create new entry
      const { error: insertError } = await supabase
        .from('progress_entries')
        .insert({
          user_id: userId,
          challenge_id: challengeId,
          entry_date: formattedDate,
          notes: postText,
          privacy: postPrivacy,
          media_urls: mediaUrls,
        });
      
      if (insertError) throw insertError;
      
      // Reset form
      setSelectedFiles([]);
      setPreviews([]);
      setPostText('');
      
      // Call callbacks
      if (onReset) onReset();
      if (onEntrySubmitted) onEntrySubmitted();
      if (onClose) onClose();
      
      // Dispatch the refresh event to update the feed
      window.dispatchEvent(new Event('refresh-entry-feed'));
      
    } catch (err: any) {
      console.error('Error posting entry:', err);
      setPostError(err.message || 'Failed to post entry');
    } finally {
      setPosting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Card className="bg-card/60 border border-border/50 overflow-hidden">
        <CardContent className="p-5">
          <div className="flex flex-col gap-4">
            {/* Header with close button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 border border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {userId ? userId.substring(0, 2).toUpperCase() : 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="text-sm font-medium">Post your progress</h4>
                  <p className="text-xs text-muted-foreground">
                    {format(selectedDate, 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 w-7 p-0 rounded-full hover:bg-muted"
                onClick={onClose || onReset}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Entry content */}
            <Textarea
              placeholder="Share your progress, thoughts, or reflections for today..."
              className="min-h-20 resize-none border border-border/50 bg-background/50 text-sm"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
            
            {/* Image previews */}
            {previews.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {previews.map((url, index) => (
                  <div key={index} className="relative rounded-md overflow-hidden aspect-square">
                    <Image 
                      src={url} 
                      alt="Preview" 
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <button
                      onClick={() => removeFile(index)}
                      className="absolute top-1 right-1 bg-black/40 rounded-full p-1 hover:bg-black/60 transition-colors"
                    >
                      <X className="h-3 w-3 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Error message */}
            {postError && (
              <div className="text-xs text-red-500 bg-red-500/10 py-2 px-3 rounded-md border border-red-500/20">
                {postError}
              </div>
            )}
            
            {/* Action buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleCameraClick}
                  className="flex items-center gap-2 text-xs h-8"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Add Photo
                </Button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept="image/*"
                  className="hidden"
                  multiple
                />
                
                <Select
                  value={postPrivacy}
                  onValueChange={setPostPrivacy}
                >
                  <SelectTrigger className="w-[100px] h-8 text-xs">
                    <SelectValue placeholder="Privacy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button 
                type="button" 
                size="sm"
                disabled={posting || (selectedFiles.length === 0 && !postText.trim())}
                onClick={handlePostSubmit}
                className="bg-primary hover:bg-primary/90 text-white font-medium px-4"
              >
                {posting ? 'Posting...' : 'Post Update'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
} 