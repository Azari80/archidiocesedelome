export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      archbishop_posts: {
        Row: {
          author_id: string | null
          category: string
          content: string | null
          cover_image_url: string | null
          created_at: string
          display_date: string | null
          excerpt: string | null
          id: string
          pdf_url: string | null
          published_at: string | null
          slug: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category: string
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          display_date?: string | null
          excerpt?: string | null
          id?: string
          pdf_url?: string | null
          published_at?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category?: string
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          display_date?: string | null
          excerpt?: string | null
          id?: string
          pdf_url?: string | null
          published_at?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          article_type: string | null
          author_id: string | null
          caption: string | null
          category: string | null
          content: string
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          featured_order: number
          gallery_urls: NonNullable<Json>
          id: string
          is_featured: boolean
          is_pinned: boolean
          pdf_url: string | null
          published_at: string | null
          pull_quote: string | null
          show_in_slider: boolean
          slider_order: number
          slider_position: string | null
          slug: string
          status: string
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          article_type?: string | null
          author_id?: string | null
          caption?: string | null
          category?: string | null
          content: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          featured_order?: number
          gallery_urls?: NonNullable<Json>
          id?: string
          is_featured?: boolean
          is_pinned?: boolean
          pdf_url?: string | null
          published_at?: string | null
          pull_quote?: string | null
          show_in_slider?: boolean
          slider_order?: number
          slider_position?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          article_type?: string | null
          author_id?: string | null
          caption?: string | null
          category?: string | null
          content?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          featured_order?: number
          gallery_urls?: NonNullable<Json>
          id?: string
          is_featured?: boolean
          is_pinned?: boolean
          pdf_url?: string | null
          published_at?: string | null
          pull_quote?: string | null
          show_in_slider?: boolean
          slider_order?: number
          slider_position?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      conseil_alias: {
        Row: {
          confirmed: boolean
          id: string
          name: string
          person_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          confirmed?: boolean
          id?: string
          name: string
          person_id: string
          source?: string
        }
        Update: {
          confirmed?: boolean
          id?: string
          name?: string
          person_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "conseil_alias_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "conseil_personnes"
            referencedColumns: ["id"]
          },
        ]
      }
      conseil_categories: {
        Row: {
          code: string
          display_order: number
          id: string
          label: string
          official_label: string
        }
        ComputedFields: never
        Insert: {
          code: string
          display_order: number
          id?: string
          label: string
          official_label: string
        }
        Update: {
          code?: string
          display_order?: number
          id?: string
          label?: string
          official_label?: string
        }
        Relationships: []
      }
      conseil_journal: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity: string
          entity_id: string
          id: string
          new_data: Json | null
          old_data: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity: string
          entity_id: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity?: string
          entity_id?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
        }
        Relationships: []
      }
      conseil_mandats: {
        Row: {
          created_at: string
          decree: string | null
          duration_years: number | null
          ends_on: string | null
          expected_counts: NonNullable<Json>
          historical: boolean
          id: string
          president_name: string
          publication_authorized: boolean
          resource_id: string | null
          starts_on: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decree?: string | null
          duration_years?: number | null
          ends_on?: string | null
          expected_counts?: NonNullable<Json>
          historical?: boolean
          id?: string
          president_name: string
          publication_authorized?: boolean
          resource_id?: string | null
          starts_on?: string | null
          status?: string
          title: string
        }
        Update: {
          created_at?: string
          decree?: string | null
          duration_years?: number | null
          ends_on?: string | null
          expected_counts?: NonNullable<Json>
          historical?: boolean
          id?: string
          president_name?: string
          publication_authorized?: boolean
          resource_id?: string | null
          starts_on?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      conseil_participations: {
        Row: {
          category_id: string | null
          congregation: string | null
          decree_function: string | null
          ended_on: string | null
          exit_reason: string | null
          id: string
          mandate_id: string
          notes: string
          official_name: string
          official_number: number
          person_id: string
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          congregation?: string | null
          decree_function?: string | null
          ended_on?: string | null
          exit_reason?: string | null
          id?: string
          mandate_id: string
          notes?: string
          official_name: string
          official_number: number
          person_id: string
          source: string
          status?: string
        }
        Update: {
          category_id?: string | null
          congregation?: string | null
          decree_function?: string | null
          ended_on?: string | null
          exit_reason?: string | null
          id?: string
          mandate_id?: string
          notes?: string
          official_name?: string
          official_number?: number
          person_id?: string
          source?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "conseil_participations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "conseil_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_participations_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "conseil_mandats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_participations_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "conseil_public_mandats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_participations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "conseil_personnes"
            referencedColumns: ["id"]
          },
        ]
      }
      conseil_personnes: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      conseil_structures: {
        Row: {
          created_at: string
          doyenne: string | null
          doyenne_reference: string | null
          id: string
          kind: string
          label: string
          notes: string
          parish_reference: string | null
          participation_id: string
          pastoral_role: string | null
          rejected: boolean
          source: string
          validity_label: string | null
          verification: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doyenne?: string | null
          doyenne_reference?: string | null
          id?: string
          kind: string
          label: string
          notes?: string
          parish_reference?: string | null
          participation_id: string
          pastoral_role?: string | null
          rejected?: boolean
          source: string
          validity_label?: string | null
          verification?: string
        }
        Update: {
          created_at?: string
          doyenne?: string | null
          doyenne_reference?: string | null
          id?: string
          kind?: string
          label?: string
          notes?: string
          parish_reference?: string | null
          participation_id?: string
          pastoral_role?: string | null
          rejected?: boolean
          source?: string
          validity_label?: string | null
          verification?: string
        }
        Relationships: [
          {
            foreignKeyName: "conseil_structures_participation_id_fkey"
            columns: ["participation_id"]
            isOneToOne: false
            referencedRelation: "conseil_participations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_structures_participation_id_fkey"
            columns: ["participation_id"]
            isOneToOne: false
            referencedRelation: "conseil_public_participations"
            referencedColumns: ["id"]
          },
        ]
      }
      doyennes: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      doyennes_backup_2026_11_14: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string | null
          name: string | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string | null
          name?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          id?: string | null
          name?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          display_order: number
          end_date: string | null
          event_type: string | null
          external_url: string | null
          featured: boolean
          gallery_images: string[]
          id: string
          image_url: string | null
          location: string | null
          pdf_url: string | null
          publish_at: string | null
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          end_date?: string | null
          event_type?: string | null
          external_url?: string | null
          featured?: boolean
          gallery_images?: string[]
          id?: string
          image_url?: string | null
          location?: string | null
          pdf_url?: string | null
          publish_at?: string | null
          start_date: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          end_date?: string | null
          event_type?: string | null
          external_url?: string | null
          featured?: boolean
          gallery_images?: string[]
          id?: string
          image_url?: string | null
          location?: string | null
          pdf_url?: string | null
          publish_at?: string | null
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_photos: {
        Row: {
          album: string
          caption: string | null
          created_at: string
          display_order: number
          id: string
          image_url: string
          status: string
          title: string | null
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          album?: string
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url: string
          status?: string
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          album?: string
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          image_url?: string
          status?: string
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      horaires_messes: {
        Row: {
          created_at: string | null
          heure: string | null
          id: string
          jour: string | null
          langue: string | null
          notes: string | null
          paroisse_id: string | null
          type_celebration: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          heure?: string | null
          id?: string
          jour?: string | null
          langue?: string | null
          notes?: string | null
          paroisse_id?: string | null
          type_celebration?: string | null
        }
        Update: {
          created_at?: string | null
          heure?: string | null
          id?: string
          jour?: string | null
          langue?: string | null
          notes?: string | null
          paroisse_id?: string | null
          type_celebration?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "horaires_messes_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "paroisses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "horaires_messes_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "v_paroisses_horaires"
            referencedColumns: ["id"]
          },
        ]
      }
      live_streams: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          ended_at: string | null
          id: string
          scheduled_at: string
          status: string
          thumbnail_url: string | null
          title: string
          updated_at: string
          youtube_url: string
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          id?: string
          scheduled_at: string
          status?: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          youtube_url: string
          youtube_video_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          ended_at?: string | null
          id?: string
          scheduled_at?: string
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          youtube_url?: string
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      media: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          media_type: string
          status: string
          thumbnail_url: string | null
          title: string
          updated_at: string
          uploaded_by: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          media_type: string
          status?: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
          url: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          media_type?: string
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          url?: string
        }
        Relationships: []
      }
      news_categories: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      nominations: {
        Row: {
          author_id: string | null
          category: string | null
          content: string | null
          cover_image_url: string | null
          created_at: string
          decree_number: string | null
          excerpt: string | null
          id: string
          pdf_url: string | null
          published_at: string | null
          status: string
          title: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          decree_number?: string | null
          excerpt?: string | null
          id?: string
          pdf_url?: string | null
          published_at?: string | null
          status?: string
          title: string
          updated_at?: string
          year: number
        }
        Update: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          decree_number?: string | null
          excerpt?: string | null
          id?: string
          pdf_url?: string | null
          published_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      paroisse_clergy: {
        Row: {
          created_at: string
          display_order: number
          fonction_canonique: string | null
          full_name: string
          id: string
          paroisse_id: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          fonction_canonique?: string | null
          full_name: string
          id?: string
          paroisse_id: string
          role: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          fonction_canonique?: string | null
          full_name?: string
          id?: string
          paroisse_id?: string
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "paroisse_clergy_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "paroisses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paroisse_clergy_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "v_paroisses_horaires"
            referencedColumns: ["id"]
          },
        ]
      }
      paroisse_clergy_backup_2026_09_27: {
        Row: {
          created_at: string | null
          display_order: number | null
          full_name: string | null
          id: string | null
          paroisse_id: string | null
          role: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      paroisse_clergy_backup_2026_11_14: {
        Row: {
          created_at: string | null
          display_order: number | null
          full_name: string | null
          id: string | null
          paroisse_id: string | null
          role: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      paroisse_clergy_retraits_2026_2027: {
        Row: {
          archived_at: string | null
          created_at: string
          display_order: number
          fonction_canonique: string | null
          full_name: string
          id: string
          paroisse_id: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          fonction_canonique?: string | null
          full_name: string
          id?: string
          paroisse_id: string
          role: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          display_order?: number
          fonction_canonique?: string | null
          full_name?: string
          id?: string
          paroisse_id?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      paroisse_clergy_sauvegarde_viii_xiii_2026_11_14: {
        Row: {
          created_at: string | null
          display_order: number | null
          fonction_canonique: string | null
          full_name: string | null
          id: string | null
          paroisse_id: string | null
          role: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          display_order?: number | null
          fonction_canonique?: string | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          fonction_canonique?: string | null
          full_name?: string | null
          id?: string | null
          paroisse_id?: string | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      paroisse_horaires: {
        Row: {
          created_at: string
          day_of_week: string
          display_order: number
          id: string
          language: string | null
          notes: string | null
          paroisse_id: string
          time_end: string | null
          time_start: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_of_week: string
          display_order?: number
          id?: string
          language?: string | null
          notes?: string | null
          paroisse_id: string
          time_end?: string | null
          time_start?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_of_week?: string
          display_order?: number
          id?: string
          language?: string | null
          notes?: string | null
          paroisse_id?: string
          time_end?: string | null
          time_start?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "paroisse_horaires_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "paroisses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paroisse_horaires_paroisse_id_fkey"
            columns: ["paroisse_id"]
            isOneToOne: false
            referencedRelation: "v_paroisses_horaires"
            referencedColumns: ["id"]
          },
        ]
      }
      paroisses: {
        Row: {
          address: string | null
          adoration: string | null
          autres_horaires: string | null
          city: string | null
          created_at: string
          description: string | null
          doyenne_id: string | null
          email: string | null
          facebook: string | null
          founded_year: number | null
          google_maps_url: string | null
          horaires_dominicales: string | null
          horaires_semaine: string | null
          id: string
          image_url: string | null
          instagram: string | null
          langues_messes: string | null
          latitude: number | null
          longitude: number | null
          messes_dimanche: string | null
          messes_samedi: string | null
          messes_semaine: string | null
          name: string
          patron: string | null
          phone: string | null
          site_web: string | null
          slug: string
          status: string
          tiktok: string | null
          type: string
          updated_at: string
          whatsapp: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          adoration?: string | null
          autres_horaires?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          doyenne_id?: string | null
          email?: string | null
          facebook?: string | null
          founded_year?: number | null
          google_maps_url?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string
          image_url?: string | null
          instagram?: string | null
          langues_messes?: string | null
          latitude?: number | null
          longitude?: number | null
          messes_dimanche?: string | null
          messes_samedi?: string | null
          messes_semaine?: string | null
          name: string
          patron?: string | null
          phone?: string | null
          site_web?: string | null
          slug: string
          status?: string
          tiktok?: string | null
          type?: string
          updated_at?: string
          whatsapp?: string | null
          youtube?: string | null
        }
        Update: {
          address?: string | null
          adoration?: string | null
          autres_horaires?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          doyenne_id?: string | null
          email?: string | null
          facebook?: string | null
          founded_year?: number | null
          google_maps_url?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string
          image_url?: string | null
          instagram?: string | null
          langues_messes?: string | null
          latitude?: number | null
          longitude?: number | null
          messes_dimanche?: string | null
          messes_samedi?: string | null
          messes_semaine?: string | null
          name?: string
          patron?: string | null
          phone?: string | null
          site_web?: string | null
          slug?: string
          status?: string
          tiktok?: string | null
          type?: string
          updated_at?: string
          whatsapp?: string | null
          youtube?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "paroisses_doyenne_id_fkey"
            columns: ["doyenne_id"]
            isOneToOne: false
            referencedRelation: "doyennes"
            referencedColumns: ["id"]
          },
        ]
      }
      paroisses_backup_2026_11_14: {
        Row: {
          address: string | null
          adoration: string | null
          autres_horaires: string | null
          city: string | null
          created_at: string | null
          description: string | null
          doyenne_id: string | null
          email: string | null
          facebook: string | null
          founded_year: number | null
          google_maps_url: string | null
          horaires_dominicales: string | null
          horaires_semaine: string | null
          id: string | null
          image_url: string | null
          instagram: string | null
          langues_messes: string | null
          latitude: number | null
          longitude: number | null
          messes_dimanche: string | null
          messes_samedi: string | null
          messes_semaine: string | null
          name: string | null
          patron: string | null
          phone: string | null
          site_web: string | null
          slug: string | null
          status: string | null
          tiktok: string | null
          type: string | null
          updated_at: string | null
          whatsapp: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          adoration?: string | null
          autres_horaires?: string | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          doyenne_id?: string | null
          email?: string | null
          facebook?: string | null
          founded_year?: number | null
          google_maps_url?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string | null
          image_url?: string | null
          instagram?: string | null
          langues_messes?: string | null
          latitude?: number | null
          longitude?: number | null
          messes_dimanche?: string | null
          messes_samedi?: string | null
          messes_semaine?: string | null
          name?: string | null
          patron?: string | null
          phone?: string | null
          site_web?: string | null
          slug?: string | null
          status?: string | null
          tiktok?: string | null
          type?: string | null
          updated_at?: string | null
          whatsapp?: string | null
          youtube?: string | null
        }
        Update: {
          address?: string | null
          adoration?: string | null
          autres_horaires?: string | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          doyenne_id?: string | null
          email?: string | null
          facebook?: string | null
          founded_year?: number | null
          google_maps_url?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string | null
          image_url?: string | null
          instagram?: string | null
          langues_messes?: string | null
          latitude?: number | null
          longitude?: number | null
          messes_dimanche?: string | null
          messes_samedi?: string | null
          messes_semaine?: string | null
          name?: string | null
          patron?: string | null
          phone?: string | null
          site_web?: string | null
          slug?: string | null
          status?: string | null
          tiktok?: string | null
          type?: string | null
          updated_at?: string | null
          whatsapp?: string | null
          youtube?: string | null
        }
        Relationships: []
      }
      paroisses_infos_complementaires: {
        Row: {
          autres_horaires: string | null
          created_at: string | null
          doyenne: string | null
          email: string | null
          facebook: string | null
          horaires_dominicales: string | null
          horaires_semaine: string | null
          id: string
          instagram: string | null
          nom_paroisse: string
          source: string | null
          telephone: string | null
          tiktok: string | null
          updated_at: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          autres_horaires?: string | null
          created_at?: string | null
          doyenne?: string | null
          email?: string | null
          facebook?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string
          instagram?: string | null
          nom_paroisse: string
          source?: string | null
          telephone?: string | null
          tiktok?: string | null
          updated_at?: string | null
          youtube?: string | null
        }
        Update: {
          autres_horaires?: string | null
          created_at?: string | null
          doyenne?: string | null
          email?: string | null
          facebook?: string | null
          horaires_dominicales?: string | null
          horaires_semaine?: string | null
          id?: string
          instagram?: string | null
          nom_paroisse?: string
          source?: string | null
          telephone?: string | null
          tiktok?: string | null
          updated_at?: string | null
          youtube?: string | null
        }
        Relationships: []
      }
      prise_possession_etapes: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          status: string
          time_label: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          status?: string
          time_label?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          status?: string
          time_label?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          category: string
          created_at: string
          description: string | null
          file_url: string
          format: string | null
          icon: string | null
          id: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          file_url: string
          format?: string | null
          icon?: string | null
          id?: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          file_url?: string
          format?: string | null
          icon?: string | null
          id?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          bool_value: boolean
          created_at: string
          key: string
          text_value: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bool_value?: boolean
          created_at?: string
          key: string
          text_value?: string | null
          updated_at?: string
        }
        Update: {
          bool_value?: boolean
          created_at?: string
          key?: string
          text_value?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      conseil_public_mandats: {
        Row: {
          decree: string | null
          duration_years: number | null
          ends_on: string | null
          expected_counts: Json | null
          historical: boolean | null
          id: string | null
          president_name: string | null
          resource_id: string | null
          starts_on: string | null
          status: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          decree?: string | null
          duration_years?: number | null
          ends_on?: string | null
          expected_counts?: Json | null
          historical?: boolean | null
          id?: string | null
          president_name?: string | null
          resource_id?: string | null
          starts_on?: string | null
          status?: string | null
          title?: string | null
        }
        Update: {
          decree?: string | null
          duration_years?: number | null
          ends_on?: string | null
          expected_counts?: Json | null
          historical?: boolean | null
          id?: string | null
          president_name?: string | null
          resource_id?: string | null
          starts_on?: string | null
          status?: string | null
          title?: string | null
        }
        Relationships: []
      }
      conseil_public_participations: {
        Row: {
          category_id: string | null
          congregation: string | null
          decree_function: string | null
          id: string | null
          mandate_id: string | null
          official_name: string | null
          official_number: number | null
          status: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "conseil_participations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "conseil_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_participations_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "conseil_mandats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_participations_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "conseil_public_mandats"
            referencedColumns: ["id"]
          },
        ]
      }
      conseil_public_structures: {
        Row: {
          doyenne: string | null
          id: string | null
          kind: string | null
          label: string | null
          participation_id: string | null
          pastoral_role: string | null
          validity_label: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "conseil_structures_participation_id_fkey"
            columns: ["participation_id"]
            isOneToOne: false
            referencedRelation: "conseil_participations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conseil_structures_participation_id_fkey"
            columns: ["participation_id"]
            isOneToOne: false
            referencedRelation: "conseil_public_participations"
            referencedColumns: ["id"]
          },
        ]
      }
      v_paroisses_horaires: {
        Row: {
          city: string | null
          email: string | null
          facebook: string | null
          heure: string | null
          id: string | null
          instagram: string | null
          jour: string | null
          langue: string | null
          name: string | null
          notes: string | null
          phone: string | null
          slug: string | null
          tiktok: string | null
          type_celebration: string | null
          youtube: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      conseil_set_status: {
        Args: { next_status: string; term_id: string }
        Returns: undefined
      }
      initialiser_paroisses_2025: { Args: { lot: Json }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "editor" | "viewer"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "viewer"],
    },
  },
} as const
