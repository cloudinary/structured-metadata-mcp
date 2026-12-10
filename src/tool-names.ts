// Auto-generated at build time
export const toolNames: Array<{ name: string; description: string }>= [
  {
    "name": "create-metadata-field",
    "description": "Creates a new structured metadata field in your account\n\nCreates a new metadata field with the specified properties and configuration."
  },
  {
    "name": "list-metadata-fields",
    "description": "Lists all structured metadata fields defined in your Cloudinary product environment\n\nRetrieves a list of all metadata fields in the product environment based on the provided filters."
  },
  {
    "name": "get-metadata-field",
    "description": "Retrieves the definition of a specific structured metadata field by its identifier (external_id)\n\nRetrieves detailed information about the specified metadata field."
  },
  {
    "name": "update-metadata-field",
    "description": "Updates the configuration of an existing metadata field\n\nUpdates the properties and configuration of the specified metadata field."
  },
  {
    "name": "delete-metadata-field",
    "description": "Deletes a structured metadata field definition from your account\n\nPermanently deletes the specified metadata field and all its associated data."
  },
  {
    "name": "update-metadata-datasource-values",
    "description": "Updates the allowed values (the datasource) for a specified metadata field\n\nUpdates the values in a metadata field's datasource, including adding, modifying, or changing the order of values."
  },
  {
    "name": "delete-metadata-datasource-values",
    "description": "Removes one or more allowed values from a metadata field's datasource\n\nRemoves specific values from a metadata field's datasource by their external IDs.\nBy default the values are only marked inactive: they stop being offered, keep counting toward the datasource value limit, and can be restored.\nWith `permanent` set to true the values are deleted for good: they are also removed from the assets that hold them, no longer count toward the limit, cannot be restored, and their external IDs can be used again. Assets themselves are never deleted. The reply then holds only the deleted values, `partial` set to true and the active `count`; an external ID that is already gone is skipped, so a repeated call succeeds.\nA permanent delete is refused, and nothing changes, when one of the values is assigned to more than the allowed number of assets (1000 by default), or when the field is mandatory and removing the values would leave an asset without a value in the field.\n"
  },
  {
    "name": "create-metadata-rule",
    "description": "Creates a new conditional metadata rule\n\nCreates a new metadata rule with the specified properties and configuration."
  },
  {
    "name": "list-metadata-rules",
    "description": "Retrieves a list of all conditional metadata rules defined in your account\n\nRetrieves a list of all metadata rules in the cloud."
  },
  {
    "name": "update-metadata-rule",
    "description": "Updates an existing conditional metadata rule's definition\n\nUpdates the properties and configuration of an existing metadata rule."
  },
  {
    "name": "delete-metadata-rule",
    "description": "Deletes a conditional metadata rule by its ID\n\nPermanently deletes a metadata rule."
  }
];
