export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      blog_post_tags: {
        Row: {
          post_id: string
          tag_id: string
        }
        Insert: {
          post_id: string
          tag_id: string
        }
        Update: {
          post_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_post_tags_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_post_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "blog_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          content_json: Json
          cover_alt: string | null
          cover_image_path: string | null
          created_at: string
          created_by: string | null
          excerpt: string
          featured: boolean
          id: string
          og_image_path: string | null
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: Database["public"]["Enums"]["publish_status"]
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          content_json?: Json
          cover_alt?: string | null
          cover_image_path?: string | null
          created_at?: string
          created_by?: string | null
          excerpt: string
          featured?: boolean
          id?: string
          og_image_path?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: Database["public"]["Enums"]["publish_status"]
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content_json?: Json
          cover_alt?: string | null
          cover_image_path?: string | null
          created_at?: string
          created_by?: string | null
          excerpt?: string
          featured?: boolean
          id?: string
          og_image_path?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["publish_status"]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      blog_tags: {
        Row: {
          id: string
          name: string
          slug: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          internal_notes: string | null
          message: string
          name: string
          read_at: string | null
          status: Database["public"]["Enums"]["contact_status"]
          subject: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          internal_notes?: string | null
          message: string
          name: string
          read_at?: string | null
          status?: Database["public"]["Enums"]["contact_status"]
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          internal_notes?: string | null
          message?: string
          name?: string
          read_at?: string | null
          status?: Database["public"]["Enums"]["contact_status"]
          subject?: string | null
        }
        Relationships: []
      }
      content_previews: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string
          id: string
          kind: Database["public"]["Enums"]["preview_kind"]
          payload: Json
          token: string
        }
        Insert: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          kind: Database["public"]["Enums"]["preview_kind"]
          payload: Json
          token?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["preview_kind"]
          payload?: Json
          token?: string
        }
        Relationships: []
      }
      experiences: {
        Row: {
          created_at: string
          details: Json | null
          end_date: string | null
          featured: boolean
          id: string
          location: string | null
          logo_alt: string | null
          logo_path: string | null
          organization: string
          period_label: string
          published: boolean
          role: string
          sort_order: number
          start_date: string | null
          summary: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          details?: Json | null
          end_date?: string | null
          featured?: boolean
          id?: string
          location?: string | null
          logo_alt?: string | null
          logo_path?: string | null
          organization: string
          period_label: string
          published?: boolean
          role: string
          sort_order?: number
          start_date?: string | null
          summary: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          end_date?: string | null
          featured?: boolean
          id?: string
          location?: string | null
          logo_alt?: string | null
          logo_path?: string | null
          organization?: string
          period_label?: string
          published?: boolean
          role?: string
          sort_order?: number
          start_date?: string | null
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      home_features: {
        Row: {
          description: string | null
          enabled: boolean
          eyebrow: string | null
          id: string
          image_alt: string | null
          image_path: string | null
          link_url: string | null
          sort_order: number
          title: string
        }
        Insert: {
          description?: string | null
          enabled?: boolean
          eyebrow?: string | null
          id?: string
          image_alt?: string | null
          image_path?: string | null
          link_url?: string | null
          sort_order?: number
          title: string
        }
        Update: {
          description?: string | null
          enabled?: boolean
          eyebrow?: string | null
          id?: string
          image_alt?: string | null
          image_path?: string | null
          link_url?: string | null
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      home_sections: {
        Row: {
          enabled: boolean
          id: string
          section_key: string
          sort_order: number
        }
        Insert: {
          enabled?: boolean
          id?: string
          section_key: string
          sort_order?: number
        }
        Update: {
          enabled?: boolean
          id?: string
          section_key?: string
          sort_order?: number
        }
        Relationships: []
      }
      leadership_roles: {
        Row: {
          external_url: string | null
          featured: boolean
          id: string
          image_alt: string | null
          image_path: string | null
          organization: string
          period_label: string
          published: boolean
          role: string
          sort_order: number
          summary: string
        }
        Insert: {
          external_url?: string | null
          featured?: boolean
          id?: string
          image_alt?: string | null
          image_path?: string | null
          organization: string
          period_label: string
          published?: boolean
          role: string
          sort_order?: number
          summary: string
        }
        Update: {
          external_url?: string | null
          featured?: boolean
          id?: string
          image_alt?: string | null
          image_path?: string | null
          organization?: string
          period_label?: string
          published?: boolean
          role?: string
          sort_order?: number
          summary?: string
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          alt_text: string
          caption: string | null
          created_at: string
          id: string
          path: string
          uploaded_by: string | null
        }
        Insert: {
          alt_text: string
          caption?: string | null
          created_at?: string
          id?: string
          path: string
          uploaded_by?: string | null
        }
        Update: {
          alt_text?: string
          caption?: string | null
          created_at?: string
          id?: string
          path?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      media_items: {
        Row: {
          date: string | null
          description: string | null
          external_url: string | null
          featured: boolean
          id: string
          published: boolean
          sort_order: number
          thumbnail_alt: string | null
          thumbnail_path: string | null
          title: string
          type: Database["public"]["Enums"]["media_type"]
        }
        Insert: {
          date?: string | null
          description?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          sort_order?: number
          thumbnail_alt?: string | null
          thumbnail_path?: string | null
          title: string
          type: Database["public"]["Enums"]["media_type"]
        }
        Update: {
          date?: string | null
          description?: string | null
          external_url?: string | null
          featured?: boolean
          id?: string
          published?: boolean
          sort_order?: number
          thumbnail_alt?: string | null
          thumbnail_path?: string | null
          title?: string
          type?: Database["public"]["Enums"]["media_type"]
        }
        Relationships: []
      }
      navigation_items: {
        Row: {
          enabled: boolean
          external: boolean
          href: string
          id: string
          label: string
          sort_order: number
        }
        Insert: {
          enabled?: boolean
          external?: boolean
          href: string
          id?: string
          label: string
          sort_order?: number
        }
        Update: {
          enabled?: boolean
          external?: boolean
          href?: string
          id?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      project_media: {
        Row: {
          alt_text: string
          caption: string | null
          id: string
          media_path: string
          project_id: string
          sort_order: number
        }
        Insert: {
          alt_text: string
          caption?: string | null
          id?: string
          media_path: string
          project_id: string
          sort_order?: number
        }
        Update: {
          alt_text?: string
          caption?: string | null
          id?: string
          media_path?: string
          project_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "project_media_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          category: string | null
          content_json: Json | null
          cover_alt: string | null
          cover_image_path: string | null
          created_at: string
          excerpt: string
          external_url: string | null
          featured: boolean
          id: string
          og_image_path: string | null
          period_label: string | null
          published: boolean
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort_order: number
          subtitle: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          content_json?: Json | null
          cover_alt?: string | null
          cover_image_path?: string | null
          created_at?: string
          excerpt: string
          external_url?: string | null
          featured?: boolean
          id?: string
          og_image_path?: string | null
          period_label?: string | null
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort_order?: number
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content_json?: Json | null
          cover_alt?: string | null
          cover_image_path?: string | null
          created_at?: string
          excerpt?: string
          external_url?: string | null
          featured?: boolean
          id?: string
          og_image_path?: string | null
          period_label?: string | null
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort_order?: number
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          biography: string | null
          cv_download_label: string | null
          cv_path: string | null
          cv_view_label: string | null
          default_description: string | null
          default_title: string | null
          favicon_path: string | null
          footer_text: string | null
          id: boolean
          location: string | null
          name_nepali: string | null
          portrait_alt: string | null
          portrait_path: string | null
          primary_og_alt: string | null
          primary_og_image: string | null
          public_email: string | null
          site_name: string
          updated_at: string
        }
        Insert: {
          biography?: string | null
          cv_download_label?: string | null
          cv_path?: string | null
          cv_view_label?: string | null
          default_description?: string | null
          default_title?: string | null
          favicon_path?: string | null
          footer_text?: string | null
          id?: boolean
          location?: string | null
          name_nepali?: string | null
          portrait_alt?: string | null
          portrait_path?: string | null
          primary_og_alt?: string | null
          primary_og_image?: string | null
          public_email?: string | null
          site_name?: string
          updated_at?: string
        }
        Update: {
          biography?: string | null
          cv_download_label?: string | null
          cv_path?: string | null
          cv_view_label?: string | null
          default_description?: string | null
          default_title?: string | null
          favicon_path?: string | null
          footer_text?: string | null
          id?: boolean
          location?: string | null
          name_nepali?: string | null
          portrait_alt?: string | null
          portrait_path?: string | null
          primary_og_alt?: string | null
          primary_og_image?: string | null
          public_email?: string | null
          site_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          enabled: boolean
          id: string
          label: string
          platform: string
          sort_order: number
          url: string
        }
        Insert: {
          enabled?: boolean
          id?: string
          label: string
          platform: string
          sort_order?: number
          url: string
        }
        Update: {
          enabled?: boolean
          id?: string
          label?: string
          platform?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
      website_content: {
        Row: {
          content: Json
          key: string
          updated_at: string
        }
        Insert: {
          content?: Json
          key: string
          updated_at?: string
        }
        Update: {
          content?: Json
          key?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_page_views: {
        Row: {
          created_at: string
          device: string
          event_id: string
          path: string
          referrer: string
          session_id: string
        }
        Insert: {
          created_at?: string
          device: string
          event_id: string
          path: string
          referrer?: string
          session_id: string
        }
        Update: {
          created_at?: string
          device?: string
          event_id?: string
          path?: string
          referrer?: string
          session_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_content_preview: {
        Args: { preview_token: string }
        Returns: {
          expires_at: string
          kind: Database["public"]["Enums"]["preview_kind"]
          payload: Json
        }[]
      }
      image_usage: { Args: { image_path: string }; Returns: string[] }
      website_analytics_summary: {
        Args: { period_days?: number }
        Returns: Json
      }
    }
    Enums: {
      contact_status: "new" | "read" | "archived"
      media_type: "youtube" | "program" | "press" | "gallery" | "other"
      preview_kind: "blog" | "project"
      publish_status: "draft" | "published"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      contact_status: ["new", "read", "archived"],
      media_type: ["youtube", "program", "press", "gallery", "other"],
      preview_kind: ["blog", "project"],
      publish_status: ["draft", "published"],
    },
  },
} as const

