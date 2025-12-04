-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create ENUM types
CREATE TYPE visibility_type AS ENUM ('public', 'private', 'friends');
CREATE TYPE challenge_status_type AS ENUM ('active', 'completed', 'cancelled', 'draft');
CREATE TYPE challenge_type AS ENUM ('daily', 'weekly', 'monthly', 'one-time', 'custom');
CREATE TYPE frequency_type AS ENUM ('daily', 'weekly', 'monthly', 'custom');
CREATE TYPE goal_type AS ENUM ('boolean', 'count', 'duration', 'quantity');
CREATE TYPE user_type AS ENUM ('user', 'admin', 'moderator');
CREATE TYPE mood_type AS ENUM ('great', 'good', 'neutral', 'bad', 'terrible');
CREATE TYPE friend_status_type AS ENUM ('pending', 'accepted', 'rejected', 'blocked', 'muted');
CREATE TYPE visibility_level_type AS ENUM ('all', 'some', 'none');
CREATE TYPE verification_method_type AS ENUM ('self-reported', 'photo', 'gps', 'timer', 'manual');
CREATE TYPE notification_type AS ENUM (
    'challenge_invite', 
    'challenge_milestone', 
    'habit_streak', 
    'friend_request', 
    'friend_activity', 
    'system_announcement',
    'achievement_unlocked',
    'challenge_reminder',
    'habit_reminder',
    'streak_at_risk'
);
CREATE TYPE entity_type AS ENUM ('challenge', 'habit', 'entry', 'user', 'system');
CREATE TYPE subscription_tier_type AS ENUM ('free', 'standard', 'premium');
CREATE TYPE subscription_status_type AS ENUM ('active', 'cancelled', 'trial', 'past_due', 'unpaid');
CREATE TYPE payment_provider_type AS ENUM ('stripe', 'paypal', 'apple', 'google');

-- Table: users
CREATE TABLE public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    display_name VARCHAR(100),
    profile_picture_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE,
    account_visibility visibility_type DEFAULT 'public',
    active BOOLEAN DEFAULT TRUE,
    profile_complete BOOLEAN DEFAULT FALSE,
    ai_preferences JSONB,
    behavior_patterns JSONB,
    success_metrics JSONB,
    notification_preferences JSONB,
    metrics JSONB,
    default_challenge_privacy visibility_type DEFAULT 'public',
    skipped_interests BOOLEAN DEFAULT FALSE,
    last_ai_interaction_at TIMESTAMP WITH TIME ZONE,
    last_ai_interaction_type VARCHAR(50),
    last_ai_interaction_model_id UUID,
    last_ai_interaction_input_data JSONB,
    last_ai_interaction_output_data JSONB,
    last_ai_interaction_user_feedback INTEGER,
    last_ai_interaction_success BOOLEAN,
    user_type user_type DEFAULT 'user'
);

-- Table: interests
CREATE TABLE public.interests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    description TEXT,
    popularity INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: user_interests
CREATE TABLE public.user_interests (
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    interest_id UUID NOT NULL REFERENCES public.interests(id) ON DELETE CASCADE,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (user_id, interest_id)
);

-- Table: challenges (for challenges)
CREATE TABLE public.challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(100) NOT NULL,
    description TEXT,
    creator_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    status challenge_status_type DEFAULT 'active',
    visibility visibility_type DEFAULT 'public',
    participant_count INTEGER DEFAULT 0,
    challenge_type challenge_type,
    frequency frequency_type,
    rules TEXT,
    metadata JSONB,
    success_criteria JSONB DEFAULT '{"min_completion_rate": 0.7, "min_check_ins": 5}',
    total_likes INTEGER DEFAULT 0,
    total_comments INTEGER DEFAULT 0,
    engagement_score DECIMAL(5,2) DEFAULT 0.0
);

-- Table: challenge_interests
CREATE TABLE public.challenge_interests (
    challenge_id UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
    interest_id UUID NOT NULL REFERENCES public.interests(id) ON DELETE CASCADE,
    PRIMARY KEY (challenge_id, interest_id)
);

-- Table: user_challenges
CREATE TABLE public.user_challenges (
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    challenge_id UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status challenge_status_type DEFAULT 'active',
    current_streak INTEGER DEFAULT 0,
    total_check_ins INTEGER DEFAULT 0,
    completion_rate DECIMAL(5,2) DEFAULT 0,
    PRIMARY KEY (user_id, challenge_id)
);

-- Table: progress_entries
CREATE TABLE public.progress_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    challenge_id UUID REFERENCES public.challenges(id) ON DELETE CASCADE,
    entry_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    notes TEXT,
    mood mood_type,
    media_urls JSONB,
    metadata JSONB,
    privacy visibility_type NOT NULL DEFAULT 'public'
);

-- Table: entry_comments
CREATE TABLE public.entry_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entry_id UUID NOT NULL REFERENCES public.progress_entries(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: entry_likes
CREATE TABLE public.entry_likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entry_id UUID NOT NULL REFERENCES public.progress_entries(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: user_friends
CREATE TABLE public.user_friends (
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    friend_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    status friend_status_type DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    
    -- Relationship metadata
    initiated_by UUID REFERENCES public.users(id), -- who sent the request
    
    -- Friendship details
    friendship_level INTEGER DEFAULT 1, -- can increase based on interaction
    friendship_score DECIMAL(5,2) DEFAULT 0.0, -- calculated score based on interactions
    
    -- Privacy and visibility
    visibility_level visibility_level_type DEFAULT 'all',
    visibility_settings JSONB DEFAULT '{"challenges": true, "habits": true, "entries": true}',
    
    -- Grouping and categorization
    friend_groups TEXT[], -- array of group names this friend belongs to
    friend_tags TEXT[], -- tags for organizing friends
    
    -- Activity
    last_interaction_at TIMESTAMP WITH TIME ZONE,
    last_interaction_type VARCHAR(50),
    total_interactions INTEGER DEFAULT 0,
    
    -- Notes
    notes TEXT, -- private notes about this friend
    
    PRIMARY KEY (user_id, friend_id),
    CHECK (user_id != friend_id) -- Prevent self-friendship
);

-- Table: habits
CREATE TABLE public.habits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    icon VARCHAR(50),
    color VARCHAR(7) DEFAULT '#3B82F6',
    
    -- Scheduling
    frequency frequency_type NOT NULL,
    frequency_details JSONB, -- for complex recurrence patterns
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    end_date DATE, -- optional end date
    time_of_day TIME, -- preferred time
    days_of_week INTEGER[], -- for weekly habits [0,1,2,3,4,5,6] where 0=Sunday
    
    -- Tracking
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    total_completions INTEGER DEFAULT 0,
    last_completed_at TIMESTAMP WITH TIME ZONE,
    skip_weekends BOOLEAN DEFAULT FALSE,
    
    -- Goals and measurement
    goal_type goal_type,
    goal_value DECIMAL(10,2), -- target value if applicable
    goal_unit VARCHAR(20), -- e.g., 'minutes', 'pages', 'steps'
    
    -- Notifications
    reminder_time TIME,
    reminder_days INTEGER[],
    reminder_enabled BOOLEAN DEFAULT TRUE,
    
    -- Metrics
    completion_rate DECIMAL(5,2) DEFAULT 0,
    difficulty_rating INTEGER, -- 1-5
    importance_rating INTEGER, -- 1-5
    
    -- AI and recommendations
    ai_generated BOOLEAN DEFAULT FALSE,
    ai_confidence_score DECIMAL(5,2),
    recommended_with JSONB, -- other habits recommended together
    
    -- Integration
    related_challenge_id UUID REFERENCES public.challenges(id) ON DELETE SET NULL,
    
    -- Standard
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    is_archived BOOLEAN DEFAULT FALSE,
    order_position INTEGER DEFAULT 0,
    visibility visibility_type DEFAULT 'private',
    notes TEXT
);

-- Table: habit_logs
CREATE TABLE public.habit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    habit_id UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    completed_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Completion details
    completion_value DECIMAL(10,2), -- for quantifiable habits (e.g., 30 minutes, 5 pages)
    completion_unit VARCHAR(20), -- unit of measurement if applicable
    
    -- User experience
    difficulty_rating INTEGER, -- how difficult was it (1-5)
    mood_rating INTEGER, -- user mood when completing (1-5)
    notes TEXT, -- any notes about this specific completion
    
    -- Context data
    location JSONB, -- optional location data
    device_type VARCHAR(50), -- where the habit was logged from
    
    -- Media attachments
    media_urls JSONB, -- photos or other media associated with completion
    
    -- Streak information
    current_streak INTEGER, -- streak at time of completion
    streak_milestone BOOLEAN DEFAULT FALSE, -- was this a milestone completion
    
    -- Challenge context
    related_challenge_id UUID REFERENCES public.challenges(id) ON DELETE SET NULL,
    
    -- Completion status
    is_partial BOOLEAN DEFAULT FALSE, -- for partial completions
    completion_percentage DECIMAL(5,2) DEFAULT 100.0,
    
    -- Validation
    is_verified BOOLEAN DEFAULT TRUE,
    verification_method verification_method_type, -- how was this verified
    
    -- Metadata
    metadata JSONB
);

-- Table: user_recommendations
CREATE TABLE public.user_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    recommendation_type VARCHAR(50) NOT NULL,
    content JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    viewed BOOLEAN DEFAULT FALSE,
    accepted BOOLEAN,
    accepted_at TIMESTAMP WITH TIME ZONE,
    reason TEXT
);

-- Table: user_ai_data (for detailed AI-related data)
CREATE TABLE public.user_ai_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    data_type VARCHAR(50) NOT NULL, -- e.g., 'habit_pattern', 'challenge_correlation', 'success_predictor'
    collected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data JSONB NOT NULL,
    confidence_score DECIMAL(5,2),
    applied BOOLEAN DEFAULT FALSE,
    feedback JSONB,
    UNIQUE(user_id, data_type)
);

-- Table: ai_models (track different AI models available in the system)
CREATE TABLE public.ai_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    version VARCHAR(50),
    model_type VARCHAR(50) NOT NULL,
    capabilities JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT TRUE,
    metadata JSONB
);

-- Table: ai_interactions (track interactions with AI)
CREATE TABLE public.ai_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    model_id UUID REFERENCES public.ai_models(id) ON DELETE SET NULL,
    interaction_type VARCHAR(50) NOT NULL, -- e.g., 'recommendation', 'analysis'
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    input_data JSONB,
    output_data JSONB,
    user_feedback INTEGER, -- rating from 1-5
    success BOOLEAN,
    context JSONB -- additional metadata
);

-- Table: notifications
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    read_at TIMESTAMP WITH TIME ZONE,
    is_read BOOLEAN DEFAULT FALSE,
    notification_type notification_type NOT NULL,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    sender_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    related_entity_id UUID,
    related_entity_type entity_type,
    action_url TEXT,
    priority INTEGER DEFAULT 1, -- 1: low, 2: medium, 3: high
    expiry_date TIMESTAMP WITH TIME ZONE,
    is_actionable BOOLEAN DEFAULT FALSE,
    action_taken BOOLEAN DEFAULT FALSE,
    action_taken_at TIMESTAMP WITH TIME ZONE,
    delivered_via JSONB DEFAULT '{"email": false, "push": false, "in_app": true}',
    metadata JSONB
);

-- Table: subscription_plans
CREATE TABLE public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(50) NOT NULL,
    tier subscription_tier_type NOT NULL,
    price_monthly DECIMAL(10,2),
    price_yearly DECIMAL(10,2),
    description TEXT,
    features JSONB NOT NULL,
    max_challenges INTEGER,
    max_challenge_creations INTEGER,
    max_ai_habits INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT TRUE,
    trial_days INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    UNIQUE(name)
);

-- Table: user_subscriptions
CREATE TABLE public.user_subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES public.subscription_plans(id),
    status subscription_status_type DEFAULT 'active',
    tier subscription_tier_type DEFAULT 'free',
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    current_period_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    current_period_end TIMESTAMP WITH TIME ZONE,
    trial_end TIMESTAMP WITH TIME ZONE,
    cancel_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    payment_provider payment_provider_type,
    payment_provider_subscription_id VARCHAR(100),
    payment_provider_customer_id VARCHAR(100),
    payment_method_id VARCHAR(100),
    is_annual BOOLEAN DEFAULT FALSE,
    auto_renew BOOLEAN DEFAULT TRUE,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    features_used JSONB DEFAULT '{}',
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

-- Friend group table (for organizing friends)
CREATE TABLE public.friend_groups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    name VARCHAR(50) NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#3B82F6',
    icon VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    privacy_settings JSONB DEFAULT '{"visibility": "private"}',
    
    UNIQUE(user_id, name)
);

-- Friend group members junction table
CREATE TABLE public.friend_group_members (
    group_id UUID NOT NULL REFERENCES public.friend_groups(id) ON DELETE CASCADE,
    friend_id UUID NOT NULL,
    user_id UUID NOT NULL,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    PRIMARY KEY (group_id, friend_id),
    FOREIGN KEY (user_id, friend_id) REFERENCES public.user_friends(user_id, friend_id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX idx_users_username ON public.users(username);
CREATE INDEX idx_users_email ON public.users(email);
CREATE INDEX idx_challenges_creator_id ON public.challenges(creator_id);
CREATE INDEX idx_user_challenges_user_id ON public.user_challenges(user_id);
CREATE INDEX idx_user_challenges_challenge_id ON public.user_challenges(challenge_id);
CREATE INDEX idx_progress_entries_user_id ON public.progress_entries(user_id);
CREATE INDEX idx_progress_entries_challenge_id ON public.progress_entries(challenge_id);
CREATE INDEX idx_progress_entries_date ON public.progress_entries(entry_date);
CREATE INDEX idx_user_friends_user_id ON public.user_friends(user_id);
CREATE INDEX idx_user_friends_friend_id ON public.user_friends(friend_id);
CREATE INDEX idx_user_interests_user_id ON public.user_interests(user_id);
CREATE INDEX idx_challenge_interests_challenge_id ON public.challenge_interests(challenge_id);
CREATE INDEX idx_entry_comments_entry_id ON public.entry_comments(entry_id);
CREATE INDEX idx_entry_likes_entry_id ON public.entry_likes(entry_id);
CREATE INDEX idx_habits_user_id ON public.habits(user_id);
CREATE INDEX idx_habits_frequency ON public.habits(frequency);
CREATE INDEX idx_habits_category ON public.habits(category);
CREATE INDEX idx_habits_is_active ON public.habits(is_active);
CREATE INDEX idx_habits_related_challenge ON public.habits(related_challenge_id);
CREATE INDEX idx_habit_logs_habit_id ON public.habit_logs(habit_id);
CREATE INDEX idx_habit_logs_user_id ON public.habit_logs(user_id);
CREATE INDEX idx_user_recommendations_user_id ON public.user_recommendations(user_id);
CREATE INDEX idx_habit_logs_completed_at ON public.habit_logs(completed_at);
CREATE INDEX idx_habit_logs_related_challenge ON public.habit_logs(related_challenge_id);
CREATE INDEX idx_habit_logs_streak_milestone ON public.habit_logs(streak_milestone);
CREATE INDEX idx_habit_logs_is_verified ON public.habit_logs(is_verified);
CREATE INDEX idx_user_friends_status ON public.user_friends(status);
CREATE INDEX idx_user_friends_initiated_by ON public.user_friends(initiated_by);
CREATE INDEX idx_user_friends_friendship_level ON public.user_friends(friendship_level);
CREATE INDEX idx_user_friends_last_interaction ON public.user_friends(last_interaction_at);
CREATE INDEX idx_friend_groups_user_id ON public.friend_groups(user_id);
CREATE INDEX idx_friend_group_members_group_id ON public.friend_group_members(group_id);
CREATE INDEX idx_friend_group_members_friend_id ON public.friend_group_members(friend_id);
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_read_status ON public.notifications(is_read);
CREATE INDEX idx_notifications_created_at ON public.notifications(created_at);
CREATE INDEX idx_notifications_notification_type ON public.notifications(notification_type);
CREATE INDEX idx_notifications_related_entity ON public.notifications(related_entity_id, related_entity_type);
CREATE INDEX idx_subscription_plans_tier ON public.subscription_plans(tier);
CREATE INDEX idx_subscription_plans_is_active ON public.subscription_plans(is_active);
CREATE INDEX idx_user_subscriptions_user_id ON public.user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_plan_id ON public.user_subscriptions(plan_id);
CREATE INDEX idx_user_subscriptions_status ON public.user_subscriptions(status);
CREATE INDEX idx_user_subscriptions_tier ON public.user_subscriptions(tier);
CREATE INDEX idx_user_subscriptions_current_period_end ON public.user_subscriptions(current_period_end); 